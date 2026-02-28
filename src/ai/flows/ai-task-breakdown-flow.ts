'use server';
/**
 * @fileOverview An AI agent to break down a high-level task into actionable sub-tasks.
 *
 * - aiTaskBreakdown - A function that handles the task breakdown process.
 * - AiTaskBreakdownInput - The input type for the aiTaskBreakdown function.
 * - AiTaskBreakdownOutput - The return type for the aiTaskBreakdown function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTaskBreakdownInputSchema = z.object({
  highLevelTaskDescription: z
    .string()
    .describe('A high-level description of the task to be broken down.'),
});
export type AiTaskBreakdownInput = z.infer<typeof AiTaskBreakdownInputSchema>;

const AiTaskBreakdownOutputSchema = z.object({
  subTasks: z
    .array(
      z.object({
        title: z.string().describe('A concise title for the sub-task.'),
        description:
          z.string().describe('A detailed description of what needs to be done for this sub-task.'),
      })
    )
    .describe('A list of actionable sub-tasks derived from the high-level task.'),
});
export type AiTaskBreakdownOutput = z.infer<typeof AiTaskBreakdownOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiTaskBreakdownPrompt',
  input: {schema: AiTaskBreakdownInputSchema},
  output: {schema: AiTaskBreakdownOutputSchema},
  prompt: `You are an expert project manager and assistant specializing in breaking down complex tasks into smaller, actionable sub-tasks.

Given a high-level task description, your goal is to generate a structured list of sub-tasks. Each sub-task should have a clear title and a detailed description explaining what needs to be done.

High-level Task: {{{highLevelTaskDescription}}}

Please provide the output in JSON format, strictly following the output schema provided. Ensure the sub-tasks are logical, sequential (if applicable), and comprehensive.`,
});

const aiTaskBreakdownFlow = ai.defineFlow(
  {
    name: 'aiTaskBreakdownFlow',
    inputSchema: AiTaskBreakdownInputSchema,
    outputSchema: AiTaskBreakdownOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function aiTaskBreakdown(
  input: AiTaskBreakdownInput
): Promise<AiTaskBreakdownOutput> {
  return aiTaskBreakdownFlow(input);
}
