'use server';

import { getBreedSuggestions, type BreedSuggestionsInput, type BreedSuggestionsOutput } from '@/ai/flows/ai-powered-breed-suggestions';

export async function suggestBreeds(
  input: BreedSuggestionsInput
): Promise<{ data: BreedSuggestionsOutput | null; error: string | null }> {
  try {
    const result = await getBreedSuggestions(input);
    return { data: result, error: null };
  } catch (error) {
    console.error('Error in suggestBreeds action:', error);
    // This provides a user-friendly error message. Avoid exposing internal error details.
    return { data: null, error: 'An unexpected error occurred while getting suggestions. Please try again later.' };
  }
}
