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

const FormSchema = z.object({
  revenueStreams: z.string().min(10, 'Please provide more detail.'),
  costStructures: z.string().min(10, 'Please provide more detail.'),
  expenseCategories: z.string().min(10, 'Please provide more detail.'),
  accountsReceivable: z.string().min(10, 'Please provide more detail.'),
  accountsPayable: z.string().min(10, 'Please provide more detail.'),
  inventoryLevels: z.string(),
  loanObligations: z.string(),
  taxComplianceMetadata: z.string(),
  industry: z.string().min(1, 'Please select an industry.'),
});

export type AnalysisState = {
  message?: string | null;
  errors?: {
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
    revenueStreams: formData.get('revenueStreams'),
    costStructures: formData.get('costStructures'),
    expenseCategories: formData.get('expenseCategories'),
    accountsReceivable: formData.get('accountsReceivable'),
    accountsPayable: formData.get('accountsPayable'),
    inventoryLevels: formData.get('inventoryLevels') || 'Not applicable',
    loanObligations: formData.get('loanObligations') || 'None',
    taxComplianceMetadata: formData.get('taxComplianceMetadata') || 'Not applicable',
    industry: formData.get('industry'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
      analysis: null,
    };
  }

  const data = validatedFields.data;
  // Rename for matching the second flow's input schema
  const insightsInput = { ...data, taxDeductions: data.taxComplianceMetadata };

  try {
    const [riskResult, insightsResult] = await Promise.all([
      financialRiskAssessment(data),
      generateActionableInsights(insightsInput),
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
