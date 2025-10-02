'use server';

/**
 * @fileOverview A research paper summarization AI agent.
 *
 * - summarizeResearchPaper - A function that summarizes a research paper.
 * - SummarizeResearchPaperInput - The input type for the summarizeResearchPaper function.
 * - SummarizeResearchPaperOutput - The return type for the summarizeResearchPaper function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeResearchPaperInputSchema = z.object({
  paperContent: z
    .string()
    .describe('The text content of the research paper to summarize.'),
});
export type SummarizeResearchPaperInput = z.infer<
  typeof SummarizeResearchPaperInputSchema
>;

const SummarizeResearchPaperOutputSchema = z.object({
  summary: z.string().describe('The summary of the research paper.'),
});
export type SummarizeResearchPaperOutput = z.infer<
  typeof SummarizeResearchPaperOutputSchema
>;

export async function summarizeResearchPaper(
  input: SummarizeResearchPaperInput
): Promise<SummarizeResearchPaperOutput> {
  return summarizeResearchPaperFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeResearchPaperPrompt',
  input: {schema: SummarizeResearchPaperInputSchema},
  output: {schema: SummarizeResearchPaperOutputSchema},
  prompt: `You are an expert research assistant. Your job is to summarize research papers so that researchers can quickly understand the core ideas and determine relevance to their work.\n\nSummarize the following research paper:\n\n{{{paperContent}}}`,
});

const summarizeResearchPaperFlow = ai.defineFlow(
  {
    name: 'summarizeResearchPaperFlow',
    inputSchema: SummarizeResearchPaperInputSchema,
    outputSchema: SummarizeResearchPaperOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
