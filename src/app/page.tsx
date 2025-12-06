import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { PetCard } from '@/components/pet-card';
import { pets } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredPets = pets.slice(0, 4);
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-banner-1');

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover object-center"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center text-white">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-tight leading-tight">
            Find Your New Best Friend
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">
            Discover loving cats and dogs from ethical breeders and rescues. Your journey to unconditional love starts here.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
            <Link href="/pets">Browse All Pets</Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="font-headline text-4xl md:text-5xl text-center mb-10">Featured Pets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="/pets">View All</Link>
          </Button>
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl md:text-5xl mb-4">Can&apos;t Decide?</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8 text-muted-foreground">
            Our AI-powered Breed Finder helps you discover the perfect companion based on your lifestyle, preferences, and needs. Let technology guide you to your perfect match.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
            <Link href="/breed-finder">Launch Breed Finder</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
