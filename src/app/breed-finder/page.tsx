import { BreedFinderForm } from '@/components/breed-finder-form';

export default function BreedFinderPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl">AI-Powered Breed Finder</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Answer a few questions about your lifestyle and preferences, and our AI will suggest the perfect pet breeds for you!
        </p>
      </div>

      <BreedFinderForm />
    </div>
  );
}
