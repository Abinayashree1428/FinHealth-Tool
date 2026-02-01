'use server';
/**
 * @fileOverview A financial coaching AI agent for SMEs that can use tools.
 *
 * - smeCoach - A function that provides financial coaching, potentially using tools.
 * - SmeCoachInput - The input type for the smeCoach function.
 * - SmeCoachOutput - The return type for the smeCoach function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// //////////////////////////////////////////////////////////////////
// Tools
// //////////////////////////////////////////////////////////////////

const getBankTransactions = ai.defineTool(
  {
    name: 'getBankTransactions',
    description:
      'Returns a list of recent bank transactions for a given bank account. Use this to get detailed, real-time transaction data to supplement a financial statement analysis.',
    inputSchema: z.object({
      accountId: z
        .string()
        .describe('The unique identifier for the bank account.'),
    }),
    outputSchema: z.array(
      z.object({
        transactionId: z.string(),
        date: z.string(),
        description: z.string(),
        amount: z.number(),
        type: z.enum(['debit', 'credit']),
      })
    ),
  },
  async (input) => {
    // In a real application, this would call a banking API.
    // For now, it returns mock data.
    console.log(`[sme-coach-tool] Fetching transactions for account: ${input.accountId}`);
    return [
      {
        transactionId: 'txn_1',
        date: '2024-07-28',
        description: 'Office Supplies',
        amount: -150.0,
        type: 'debit',
      },
      {
        transactionId: 'txn_2',
        date: '2024-07-27',
        description: 'Client Payment - Project X',
        amount: 2500.0,
        type: 'credit',
      },
      {
        transactionId: 'txn_3',
        date: '2024-07-26',
        description: 'Software Subscription',
        amount: -45.0,
        type: 'debit',
      },
    ];
  }
);

// //////////////////////////////////////////////////////////////////
// Flow
// //////////////////////////////////////////////////////////////////

export const SmeCoachInputSchema = z.object({
  financialStatementDataUri: z
    .string()
    .describe(
      "A financial statement file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  industry: z.string().describe('The industry of the business.'),
  language: z
    .string()
    .describe('The language for the output (e.g., English, Hindi).'),
  userRequest: z
    .string()
    .describe('A specific question or area of focus from the user.'),
  accountId: z
    .string()
    .optional()
    .describe(
      'The associated bank account ID, if available for tool use.'
    ),
});
export type SmeCoachInput = z.infer<typeof SmeCoachInputSchema>;

export const SmeCoachOutputSchema = z.object({
  response: z
    .string()
    .describe('The comprehensive answer to the user request.'),
});
export type SmeCoachOutput = z.infer<typeof SmeCoachOutputSchema>;

export async function smeCoach(
  input: SmeCoachInput
): Promise<SmeCoachOutput> {
  return smeCoachFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smeCoachPrompt',
  input: {schema: SmeCoachInputSchema},
  output: {schema: SmeCoachOutputSchema},
  tools: [getBankTransactions],
  prompt: `You are an expert financial coach for Small and Medium Enterprises (SMEs). Your goal is to provide clear, actionable advice.

Analyze the user's request and their provided financial statement.

If the financial statement lacks detail for a specific query (e.g., "Why were my costs high last week?"), and an account ID is available, use the 'getBankTransactions' tool to get more specific data.

Base your final response on all available information.

User's Request: {{{userRequest}}}
Financial Statement: {{media url=financialStatementDataUri}}
Industry: {{{industry}}}

Your entire response must be in the following language: {{{language}}}.
`,
});

const smeCoachFlow = ai.defineFlow(
  {
    name: 'smeCoachFlow',
    inputSchema: SmeCoachInputSchema,
    outputSchema: SmeCoachOutputSchema,
  },
  async (input) => {
    const llmResponse = await prompt(input);
    return { response: llmResponse.output!.response };
  }
);
