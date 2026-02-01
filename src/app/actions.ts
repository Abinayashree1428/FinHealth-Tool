'use server';
import { z } from 'zod';
import {
  financialRiskAssessment,
  type FinancialRiskAssessmentOutput,
} from '@/ai/flows/financial-risk-assessment';
import {
  generateActionableInsights,
  type ActionableInsightOutput,
} from '@/ai/flows/actionable-insight-generator';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'text/csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
];

const FormSchema = z.object({
  financialStatementFile: z
    .instanceof(File)
    .refine(file => file.size > 0, 'Please upload a file.')
    .refine(file => file.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      file => ACCEPTED_FILE_TYPES.includes(file.type),
      'Invalid file format. Only PDF, CSV, and XLSX are supported.'
    ),
  industry: z.string().min(1, 'Please select an industry.'),
  language: z.string().min(1, 'Please select a language.'),
});

export type AnalysisState = {
  message?: string | null;
  errors?: {
    financialStatementFile?: string[];
    industry?: string[];
    language?: string[];
    [key: string]: string[] | undefined;
  };
  analysis?: {
    risk: FinancialRiskAssessmentOutput;
    insights: ActionableInsightOutput;
  } | null;
};

export async function getFinancialAnalysis(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = FormSchema.safeParse({
    financialStatementFile: formData.get('financialStatementFile'),
    industry: formData.get('industry'),
    language: formData.get('language'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
      analysis: null,
    };
  }

  const { financialStatementFile, industry, language } = validatedFields.data;

  // Convert file to data URI
  const buffer = await financialStatementFile.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  const dataUri = `data:${financialStatementFile.type};base64,${base64}`;

  // Prepare input for AI flows.
  const flowInput = {
    industry,
    language,
    financialStatementDataUri: dataUri,
  };

  try {
    const [riskResult, insightsResult] = await Promise.all([
      financialRiskAssessment(flowInput),
      generateActionableInsights(flowInput),
    ]);

    return {
      message: 'Analysis complete.',
      analysis: {
        risk: riskResult,
        insights: insightsResult,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred during AI analysis. Please try again.',
      analysis: null,
    };
  }
}
