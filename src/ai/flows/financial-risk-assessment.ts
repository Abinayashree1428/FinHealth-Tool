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
  revenueStreams: z.string().describe('Description of the company\'s revenue streams.'),
  costStructures: z.string().describe('Description of the company\'s cost structures.'),
  expenseCategories: z.string().describe('Detailed breakdown of the company\'s expense categories.'),
  accountsReceivable: z.string().describe('Information about the company\'s accounts receivable.'),
  accountsPayable: z.string().describe('Information about the company\'s accounts payable.'),
  inventoryLevels: z.string().describe('Information about the company\'s inventory levels, if applicable.'),
  loanObligations: z.string().describe('Details of the company\'s loan and credit obligations.'),
  taxComplianceMetadata: z.string().describe('Metadata related to the company\'s tax deductions and compliance.'),
  industry: z.string().describe('The industry the company operates in.'),
});
export type FinancialRiskAssessmentInput = z.infer<typeof FinancialRiskAssessmentInputSchema>;

const FinancialRiskAssessmentOutputSchema = z.object({
  creditworthiness: z.string().describe('AI assessment of the company\'s creditworthiness.'),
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

  Evaluate the creditworthiness and financial risks of the company based on the provided financial data and industry.
  Provide actionable recommendations to mitigate these risks.

  Industry: {{{industry}}}
  Revenue Streams: {{{revenueStreams}}}
  Cost Structures: {{{costStructures}}}
  Expense Categories: {{{expenseCategories}}}
  Accounts Receivable: {{{accountsReceivable}}}
  Accounts Payable: {{{accountsPayable}}}
  Inventory Levels: {{{inventoryLevels}}}
  Loan Obligations: {{{loanObligations}}}
  Tax Compliance Metadata: {{{taxComplianceMetadata}}}

  Your assessment should cover creditworthiness, potential financial risks, and recommendations for improvement. Adhere to the output schema descriptions when producing the response.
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
