'use server';

import {
  generateTopicSuggestions,
  type GenerateTopicSuggestionsInput,
} from '@/ai/flows/ai-generated-topic-suggestions';
import { z } from 'zod';

const formSchema = z.object({
  academicBackground: z.string().min(10),
  interests: z.string().min(10),
});

export async function generateTopicsAction(
  input: GenerateTopicSuggestionsInput
) {
  const parsed = formSchema.safeParse(input);
  if (!parsed.success) {
    return { error: 'Invalid input. Please provide more details.' };
  }

  try {
    const output = await generateTopicSuggestions(parsed.data);
    return { data: output };
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
