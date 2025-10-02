'use server';
/**
 * @fileOverview AI-powered mentor matching flow.
 *
 * - smartMentorMatching - A function that suggests potential mentors based on research interests and academic background.
 * - SmartMentorMatchingInput - The input type for the smartMentorMatching function.
 * - SmartMentorMatchingOutput - The return type for the smartMentorMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMentorMatchingInputSchema = z.object({
  researchInterests: z
    .string()
    .describe('The research interests of the student.'),
  academicBackground: z
    .string()
    .describe('The academic background of the student.'),
  mentorExpertise: z
    .string()
    .optional()
    .describe('The area of expertise of the mentor, if known.'),
});
export type SmartMentorMatchingInput = z.infer<
  typeof SmartMentorMatchingInputSchema
>;

const SmartMentorMatchingOutputSchema = z.object({
  suggestedMentors: z
    .array(z.string())
    .describe('A list of suggested mentors based on the input.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the mentor suggestions.'),
});
export type SmartMentorMatchingOutput = z.infer<
  typeof SmartMentorMatchingOutputSchema
>;

export async function smartMentorMatching(
  input: SmartMentorMatchingInput
): Promise<SmartMentorMatchingOutput> {
  return smartMentorMatchingFlow(input);
}

const smartMentorMatchingPrompt = ai.definePrompt({
  name: 'smartMentorMatchingPrompt',
  input: {schema: SmartMentorMatchingInputSchema},
  output: {schema: SmartMentorMatchingOutputSchema},
  prompt: `You are an expert in mentor matching, skilled at connecting students with the most suitable mentors based on their research interests and academic background.

  Given the following information about a student:

  Research Interests: {{{researchInterests}}}
  Academic Background: {{{academicBackground}}}

  Suggest a list of potential mentors who would be a good fit for this student. Explain your reasoning for each suggestion. Limit the list to maximum 3 mentors.

  Output should be in the following format:
  {
    "suggestedMentors": ["Mentor 1", "Mentor 2", "Mentor 3"],
    "reasoning": "Explanation for each mentor suggestion."
  }
  `,
});

const smartMentorMatchingFlow = ai.defineFlow(
  {
    name: 'smartMentorMatchingFlow',
    inputSchema: SmartMentorMatchingInputSchema,
    outputSchema: SmartMentorMatchingOutputSchema,
  },
  async input => {
    const {output} = await smartMentorMatchingPrompt(input);
    return output!;
  }
);
