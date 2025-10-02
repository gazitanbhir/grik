'use server';

/**
 * @fileOverview An AI-powered research topic suggestion flow.
 *
 * - generateTopicSuggestions - A function that generates research topic suggestions based on user input.
 * - GenerateTopicSuggestionsInput - The input type for the generateTopicSuggestions function.
 * - GenerateTopicSuggestionsOutput - The return type for the generateTopicSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTopicSuggestionsInputSchema = z.object({
  academicBackground: z
    .string()
    .describe('Your academic background, including major and degree level.'),
  interests: z.string().describe('Your research interests.'),
});
export type GenerateTopicSuggestionsInput = z.infer<
  typeof GenerateTopicSuggestionsInputSchema
>;

const GenerateTopicSuggestionsOutputSchema = z.object({
  topicSuggestions: z
    .array(z.string())
    .describe(
      'A list of research topic suggestions based on the provided background and interests.'
    ),
});
export type GenerateTopicSuggestionsOutput = z.infer<
  typeof GenerateTopicSuggestionsOutputSchema
>;

export async function generateTopicSuggestions(
  input: GenerateTopicSuggestionsInput
): Promise<GenerateTopicSuggestionsOutput> {
  return generateTopicSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTopicSuggestionsPrompt',
  input: {schema: GenerateTopicSuggestionsInputSchema},
  output: {schema: GenerateTopicSuggestionsOutputSchema},
  prompt: `You are an expert research topic suggestion assistant. Based on the student's academic background and interests, suggest three potential research topics.

Academic Background: {{{academicBackground}}}
Interests: {{{interests}}}

Topic Suggestions:
`,
});

const generateTopicSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateTopicSuggestionsFlow',
    inputSchema: GenerateTopicSuggestionsInputSchema,
    outputSchema: GenerateTopicSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
