'use server';

/**
 * @fileOverview An AI tool that monitors and reasons to confirm no pricing issues will be triggered by the AI agents in the application's financial calculations.
 *
 * - aiPricingSafeguard - A function that monitors and reasons about potential pricing issues.
 * - AIPricingSafeguardInput - The input type for the aiPricingSafeguard function.
 * - AIPricingSafeguardOutput - The return type for the aiPricingSafeguard function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPricingSafeguardInputSchema = z.object({
  financialCalculationDescription: z
    .string()
    .describe('The description of the financial calculation being performed.'),
  pricingDetails: z
    .string()
    .describe('Detailed information about the pricing model and parameters.'),
  aiAgentDetails: z
    .string()
    .describe('Details about the AI agent performing the calculation, including its logic and constraints.'),
});
export type AIPricingSafeguardInput = z.infer<typeof AIPricingSafeguardInputSchema>;

const AIPricingSafeguardOutputSchema = z.object({
  potentialPricingIssues: z
    .string()
    .describe('A detailed explanation of any potential pricing issues identified.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the identified pricing issues, including the logic and data used.'),
  recommendations: z
    .string()
    .describe('Recommendations for mitigating the identified pricing issues.'),
  overallRiskAssessment: z
    .string()
    .describe('An assessment of the overall risk associated with the pricing calculation.'),
});
export type AIPricingSafeguardOutput = z.infer<typeof AIPricingSafeguardOutputSchema>;

export async function aiPricingSafeguard(input: AIPricingSafeguardInput): Promise<AIPricingSafeguardOutput> {
  return aiPricingSafeguardFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPricingSafeguardPrompt',
  input: {schema: AIPricingSafeguardInputSchema},
  output: {schema: AIPricingSafeguardOutputSchema},
  prompt: `You are an AI agent specializing in identifying potential pricing issues in financial calculations performed by other AI agents.

You will receive a description of the financial calculation, pricing details, and information about the AI agent performing the calculation.

Based on this information, you will identify any potential pricing issues, explain your reasoning, provide recommendations for mitigating the issues, and assess the overall risk associated with the pricing calculation.

Financial Calculation Description: {{{financialCalculationDescription}}}
Pricing Details: {{{pricingDetails}}}
AI Agent Details: {{{aiAgentDetails}}}

Respond with your analysis, reasoning, recommendations, and overall risk assessment. Focus on transparency and trustworthiness in your evaluation.
`,
});

const aiPricingSafeguardFlow = ai.defineFlow(
  {
    name: 'aiPricingSafeguardFlow',
    inputSchema: AIPricingSafeguardInputSchema,
    outputSchema: AIPricingSafeguardOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
