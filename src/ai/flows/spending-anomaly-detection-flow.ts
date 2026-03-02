'use server';
/**
 * @fileOverview A GenAI tool for detecting anomalous spending patterns.
 *
 * - detectSpendingAnomalies - A function that detects unusual spending.
 * - SpendingAnomalyDetectionInput - The input type for the detectSpendingAnomalies function.
 - SpendingAnomalyDetectionOutput - The return type for the detectSpendingAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const TransactionSchema = z.object({
  id: z.string().describe('Unique identifier for the transaction.'),
  amount: z.number().describe('The amount of the transaction.'),
  category: z.string().describe('The spending category for the transaction (e.g., "Groceries", "Entertainment").'),
  date: z.string().describe('The date of the transaction in YYYY-MM-DD format.'),
  description: z.string().optional().describe('An optional description of the transaction.'),
});

const SpendingAnomalyDetectionInputSchema = z.object({
  currentTransactions: z.array(TransactionSchema).describe('A list of recent transactions to analyze.'),
  averageMonthlySpendingByCategory: z.record(z.string(), z.number()).describe('An object containing average monthly spending for each category, where keys are category names and values are average amounts.'),
});
export type SpendingAnomalyDetectionInput = z.infer<typeof SpendingAnomalyDetectionInputSchema>;

// Output Schema
const AnomalousTransactionSchema = TransactionSchema.extend({
  reason: z.string().describe('The reason why this transaction is considered anomalous.'),
});

const SpendingAnomalyDetectionOutputSchema = z.object({
  anomalousTransactions: z.array(AnomalousTransactionSchema).describe('A list of transactions identified as unusual or deviating from typical behavior.'),
  budgetAdjustmentSuggestions: z.array(z.string()).optional().describe('Optional suggestions for budget adjustments based on identified spending patterns.'),
});
export type SpendingAnomalyDetectionOutput = z.infer<typeof SpendingAnomalyDetectionOutputSchema>;

// Wrapper function
export async function detectSpendingAnomalies(input: SpendingAnomalyDetectionInput): Promise<SpendingAnomalyDetectionOutput> {
  return spendingAnomalyDetectionFlow(input);
}

// Prompt definition
const spendingAnomalyDetectionPrompt = ai.definePrompt({
  name: 'spendingAnomalyDetectionPrompt',
  input: {schema: SpendingAnomalyDetectionInputSchema},
  output: {schema: SpendingAnomalyDetectionOutputSchema},
  prompt: `You are an expert financial analyst for "PocketWise". Your task is to analyze user spending patterns and identify any transactions that appear significantly unusual or deviate from their typical behavior.\n\nHere are the user's recent transactions:\n{{{JSON.stringify currentTransactions indent=2}}}\n\nHere is the user's average monthly spending across different categories:\n{{{JSON.stringify averageMonthlySpendingByCategory indent=2}}}\n\nCarefully compare each recent transaction against the user's typical spending habits, specifically looking at the 'averageMonthlySpendingByCategory'.\nIdentify any transactions that are significantly higher than expected for their category, or seem unusual in context.\n\nFor each anomalous transaction, provide a clear 'reason' explaining why it's considered unusual.\nAdditionally, based on the overall spending patterns and identified anomalies, suggest specific 'budgetAdjustmentSuggestions' if you believe there are areas where the user should reconsider their spending or adjust their budget. If no specific suggestions are warranted, return an empty array for 'budgetAdjustmentSuggestions'.`,
});

// Flow definition
const spendingAnomalyDetectionFlow = ai.defineFlow(
  {
    name: 'spendingAnomalyDetectionFlow',
    inputSchema: SpendingAnomalyDetectionInputSchema,
    outputSchema: SpendingAnomalyDetectionOutputSchema,
  },
  async (input) => {
    const {output} = await spendingAnomalyDetectionPrompt(input);
    if (!output) {
      throw new Error('Failed to detect spending anomalies.');
    }
    return output;
  }
);
