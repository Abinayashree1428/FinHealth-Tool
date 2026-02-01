'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating actionable insights and recommendations for SMEs based on their financial data.
 *
 * - generateActionableInsights - An async function that takes financial data as input and returns actionable insights and recommendations.
 * - ActionableInsightInput - The input type for the generateActionableInsights function.
 * - ActionableInsightOutput - The output type for the generateActionableInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the flow
const ActionableInsightInputSchema = z.object({
  financialStatementDataUri: z
    .string()
    .describe(
      "A financial statement file (PDF, CSV, or XLSX) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  industry: z.string().describe('The industry of the business.'),
  language: z
    .string()
    .describe('The language for the output (e.g., English, Hindi).'),
});

export type ActionableInsightInput = z.infer<typeof ActionableInsightInputSchema>;

// Define the output schema for the flow
const ActionableInsightOutputSchema = z.object({
  costOptimization: z.string().describe('Recommendations for cost optimization.'),
  financialProductSelection: z
    .string()
    .describe('Recommendations for suitable financial products.'),
  workingCapitalImprovements: z
    .string()
    .describe('Recommendations for working capital improvements.'),
  creditworthiness: z.string().describe('An assessment of the business creditworthiness'),
  financialRisks: z.string().describe('Identified financial risks.'),
});

export type ActionableInsightOutput = z.infer<typeof ActionableInsightOutputSchema>;

// Define the flow function
export async function generateActionableInsights(
  input: ActionableInsightInput
): Promise<ActionableInsightOutput> {
  return actionableInsightFlow(input);
}

// Define the prompt
const insightPrompt = ai.definePrompt({
  name: 'insightPrompt',
  input: {schema: ActionableInsightInputSchema},
  output: {schema: ActionableInsightOutputSchema},
  prompt: `You are an AI-powered financial advisor for Small and Medium Enterprises (SMEs).

  Based on the provided financial statement, generate actionable insights and recommendations for cost optimization, financial product selection, and working capital improvements.

  Consider the industry of the business when making your recommendations.

  Financial Statement: {{media url=financialStatementDataUri}}
  Industry: {{{industry}}}

  Provide a detailed assessment of creditworthiness and highlight potential financial risks.

  Format your output clearly and concisely, with specific recommendations for each area.

  Your entire response must be in the following language: {{{language}}}.
  `,
});

// Define the Genkit flow
const actionableInsightFlow = ai.defineFlow(
  {
    name: 'actionableInsightFlow',
    inputSchema: ActionableInsightInputSchema,
    outputSchema: ActionableInsightOutputSchema,
  },
  async input => {
    const {output} = await insightPrompt(input);
    return output!;
  }
);
