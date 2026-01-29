'use server';
/**
 * @fileOverview AI-powered portfolio generation for freelancers using FreelanceFlow history.
 *
 * - aiPortfolioFromFreelanceFlow - A function that generates an AI portfolio based on FreelanceFlow history.
 * - AIPortfolioFromFreelanceFlowInput - The input type for the aiPortfolioFromFreelanceFlow function.
 * - AIPortfolioFromFreelanceFlowOutput - The return type for the aiPortfolioFromFreelanceFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPortfolioFromFreelanceFlowInputSchema = z.object({
  freelanceFlowHistory: z
    .string()
    .describe('The FreelanceFlow history of the freelancer.'),
  stylePreferences: z
    .string()
    .optional()
    .describe('Optional style preferences for the portfolio.'),
});
export type AIPortfolioFromFreelanceFlowInput = z.infer<
  typeof AIPortfolioFromFreelanceFlowInputSchema
>;

const AIPortfolioFromFreelanceFlowOutputSchema = z.object({
  portfolioContent: z
    .string()
    .describe('The generated AI portfolio content.'),
});
export type AIPortfolioFromFreelanceFlowOutput = z.infer<
  typeof AIPortfolioFromFreelanceFlowOutputSchema
>;

export async function aiPortfolioFromFreelanceFlow(
  input: AIPortfolioFromFreelanceFlowInput
): Promise<AIPortfolioFromFreelanceFlowOutput> {
  return aiPortfolioFromFreelanceFlowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPortfolioFromFreelanceFlowPrompt',
  input: {schema: AIPortfolioFromFreelanceFlowInputSchema},
  output: {schema: AIPortfolioFromFreelanceFlowOutputSchema},
  prompt: `You are an AI portfolio generator for freelancers.

  Create a portfolio based on the freelancer's history on FreelanceFlow.  Consider any specified style preferences when generating the portfolio.

FreelanceFlow History: {{{freelanceFlowHistory}}}
Style Preferences: {{{stylePreferences}}}

Portfolio Content:`,
});

const aiPortfolioFromFreelanceFlowFlow = ai.defineFlow(
  {
    name: 'aiPortfolioFromFreelanceFlowFlow',
    inputSchema: AIPortfolioFromFreelanceFlowInputSchema,
    outputSchema: AIPortfolioFromFreelanceFlowOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
