// src/ai/flows/ai-powered-breed-suggestions.ts
'use server';
/**
 * @fileOverview Provides AI-powered breed suggestions based on user preferences.
 *
 * - getBreedSuggestions - A function that returns breed suggestions.
 * - BreedSuggestionsInput - The input type for the getBreedSuggestions function.
 * - BreedSuggestionsOutput - The return type for the getBreedSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BreedSuggestionsInputSchema = z.object({
  lifestyle: z
    .string()
    .describe('Describe your lifestyle, including living space, activity level, and time availability.'),
  preferences: z.string().describe('List your preferences for a pet, such as size, temperament, and grooming needs.'),
  requirements: z.string().describe('Specify any specific requirements, such as allergies or experience with pets.'),
});
export type BreedSuggestionsInput = z.infer<typeof BreedSuggestionsInputSchema>;

const BreedSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of suggested dog or cat breeds based on the input criteria.'),
  reasoning: z.string().describe('Explanation of why the breeds were suggested.'),
});
export type BreedSuggestionsOutput = z.infer<typeof BreedSuggestionsOutputSchema>;

export async function getBreedSuggestions(input: BreedSuggestionsInput): Promise<BreedSuggestionsOutput> {
  return breedSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'breedSuggestionsPrompt',
  input: {schema: BreedSuggestionsInputSchema},
  output: {schema: BreedSuggestionsOutputSchema},
  prompt: `You are an expert in matching people with the perfect pet breeds. Based on the following information about the user's lifestyle, preferences, and requirements, suggest a list of dog or cat breeds that would be a good fit. Explain your reasoning for each suggestion.

Lifestyle: {{{lifestyle}}}
Preferences: {{{preferences}}}
Requirements: {{{requirements}}}

Format your response as a JSON object with "suggestions" (an array of breed names) and "reasoning" (an explanation for each suggestion).`,
});

const breedSuggestionsFlow = ai.defineFlow(
  {
    name: 'breedSuggestionsFlow',
    inputSchema: BreedSuggestionsInputSchema,
    outputSchema: BreedSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
