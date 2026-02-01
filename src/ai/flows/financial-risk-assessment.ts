'use server';

/**
 * @fileOverview Financial risk assessment flow using AI to evaluate creditworthiness and identify potential financial risks.
 *
 * - financialRiskAssessment - A function that handles the financial risk assessment process.
 * - FinancialRiskAssessmentInput - The input type for the financialRiskAssessment function.
 * - FinancialRiskAssessmentOutput - The return type for the financialRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialRiskAssessmentInputSchema = z.object({
  financialStatementDataUri: z.string().describe(
    "A financial statement file (PDF, CSV, or XLSX) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
  industry: z.string().describe('The industry the company operates in.'),
  language: z
    .string()
    .describe('The language for the output (e.g., English, Hindi).'),
});
export type FinancialRiskAssessmentInput = z.infer<typeof FinancialRiskAssessmentInputSchema>;

const FinancialRiskAssessmentOutputSchema = z.object({
  creditworthiness: z.string().describe("AI assessment of the company's creditworthiness."),
  financialRisks: z.string().describe('Identified potential financial risks for the company.'),
  recommendations: z.string().describe('Actionable recommendations to mitigate identified financial risks.'),
});
export type FinancialRiskAssessmentOutput = z.infer<typeof FinancialRiskAssessmentOutputSchema>;

export async function financialRiskAssessment(input: FinancialRiskAssessmentInput): Promise<FinancialRiskAssessmentOutput> {
  return financialRiskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialRiskAssessmentPrompt',
  input: {schema: FinancialRiskAssessmentInputSchema},
  output: {schema: FinancialRiskAssessmentOutputSchema},
  prompt: `You are an AI financial analyst specializing in risk assessment for SMEs.

  Evaluate the creditworthiness and financial risks of the company based on the provided financial statement and industry.
  Provide actionable recommendations to mitigate these risks.

  Industry: {{{industry}}}
  Financial Statement: {{media url=financialStatementDataUri}}

  Your assessment should cover creditworthiness, potential financial risks, and recommendations for improvement. Adhere to the output schema descriptions when producing the response.
  
  Your entire response must be in the following language: {{{language}}}.
  `,
});

const financialRiskAssessmentFlow = ai.defineFlow(
  {
    name: 'financialRiskAssessmentFlow',
    inputSchema: FinancialRiskAssessmentInputSchema,
    outputSchema: FinancialRiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
