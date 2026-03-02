'use server';
/**
 * @fileOverview A financial advisor AI agent that provides data-driven suggestions for adjusting category budgets.
 *
 * - getBudgetAdjustmentSuggestions - A function that handles the budget adjustment suggestion process.
 * - BudgetAdjustmentSuggestionsInput - The input type for the getBudgetAdjustmentSuggestions function.
 * - BudgetAdjustmentSuggestionsOutput - The return type for the getBudgetAdjustmentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingHistoryItemSchema = z.object({
  amount: z.number().describe('The amount of the expense.'),
  category: z.string().describe('The category of the expense.'),
  date: z.string().describe('The date of the expense in YYYY-MM-DD format.'),
});

const CurrentBudgetItemSchema = z.object({
  category: z.string().describe('The name of the budget category.'),
  limit: z.number().describe('The current monthly budget limit for this category.'),
});

const BudgetAdjustmentSuggestionsInputSchema = z.object({
  spendingHistory: z
    .array(SpendingHistoryItemSchema)
    .describe('A detailed history of the user\u0027s past expenses.'),
  currentBudgets: z
    .array(CurrentBudgetItemSchema)
    .describe('The user\u0027s current budget limits for various categories.'),
  financialGoals: z
    .string()
    .describe(
      'A description of the user\u0027s financial goals (e.g., "save for a down payment", "reduce discretionary spending").'
    ),
});
export type BudgetAdjustmentSuggestionsInput = z.infer<
  typeof BudgetAdjustmentSuggestionsInputSchema
>;

const BudgetAdjustmentSuggestionSchema = z.object({
  category: z.string().describe('The category for which the budget adjustment is suggested.'),
  suggestedLimit: z
    .number()
    .describe('The new suggested monthly budget limit for the category.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested budget adjustment.'),
});

const BudgetAdjustmentSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(BudgetAdjustmentSuggestionSchema)
    .describe('An array of suggested budget adjustments.'),
});
export type BudgetAdjustmentSuggestionsOutput = z.infer<
  typeof BudgetAdjustmentSuggestionsOutputSchema
>;

export async function getBudgetAdjustmentSuggestions(
  input: BudgetAdjustmentSuggestionsInput
): Promise<BudgetAdjustmentSuggestionsOutput> {
  return budgetAdjustmentSuggestionsFlow(input);
}

const budgetAdjustmentPrompt = ai.definePrompt({
  name: 'budgetAdjustmentPrompt',
  input: {schema: BudgetAdjustmentSuggestionsInputSchema},
  output: {schema: BudgetAdjustmentSuggestionsOutputSchema},
  prompt: `You are a helpful financial advisor. Your task is to analyze a user's spending history and current budgets, then provide data-driven suggestions for adjusting their category budgets to help them optimize their financial planning and achieve their financial goals.

Analyze the provided spending history and current budget limits. Consider the user's financial goals when making suggestions.

If a category is underspent, suggest decreasing the budget.
If a category is overspent, suggest increasing the budget or provide strategies to reduce spending in that area if it aligns with financial goals.
If there's no spending in a budgeted category, consider if the budget is necessary or if funds could be reallocated.

Make sure to provide clear reasoning for each suggestion.

Spending History:
{{#each spendingHistory}}
- Category: {{{category}}}, Amount: {{{amount}}}, Date: {{{date}}}
{{/each}}

Current Budgets:
{{#each currentBudgets}}
- Category: {{{category}}}, Current Limit: {{{limit}}}
{{/each}}

Financial Goals: {{{financialGoals}}}

Provide your suggestions in the specified JSON format.`,
});

const budgetAdjustmentSuggestionsFlow = ai.defineFlow(
  {
    name: 'budgetAdjustmentSuggestionsFlow',
    inputSchema: BudgetAdjustmentSuggestionsInputSchema,
    outputSchema: BudgetAdjustmentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await budgetAdjustmentPrompt(input);
    if (!output) {
      throw new Error('Failed to get budget adjustment suggestions from the AI.');
    }
    return output;
  }
);
