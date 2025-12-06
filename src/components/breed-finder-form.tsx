'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { suggestBreeds } from '@/app/breed-finder/actions';
import type { BreedSuggestionsOutput } from '@/ai/flows/ai-powered-breed-suggestions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { PawPrint, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  lifestyle: z.string().min(10, 'Please describe your lifestyle in a bit more detail.'),
  preferences: z.string().min(10, 'Please describe your preferences in a bit more detail.'),
  requirements: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export function BreedFinderForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BreedSuggestionsOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lifestyle: '',
      preferences: '',
      requirements: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setError(null);
    setResult(null);

    const response = await suggestBreeds(values);

    if (response.error) {
      setError(response.error);
    } else {
      setResult(response.data);
    }

    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Tell Us About You</CardTitle>
        <CardDescription>The more details you provide, the better our suggestions will be.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="lifestyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lifestyle</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I live in a small apartment in the city, work 9-5, and enjoy hiking on weekends."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pet Preferences</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I'm looking for a medium-sized dog that is good with children and doesn't shed much."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="requirements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Specific Requirements (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., I have a mild cat allergy, so I need a hypoallergenic breed." rows={2} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading} size="lg" className="w-full">
              {loading ? (
                <>
                  <PawPrint className="mr-2 h-5 w-5 animate-spin" />
                  Finding Your Match...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Get Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>

        {error && (
          <Alert variant="destructive" className="mt-8">
            <AlertTitle>An Error Occurred</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <div className="mt-12">
            <h3 className="font-headline text-3xl text-center mb-6">Your Purrfect Matches!</h3>
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Top Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-2">
                    {result.suggestions.map((breed) => (
                      <li key={breed} className="font-semibold text-lg">{breed}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Reasoning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{result.reasoning}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
