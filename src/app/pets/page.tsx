import { PetFilters } from '@/components/pet-filters';
import { pets } from '@/lib/data';

export default function PetsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl">Meet Our Friends</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse our collection of adorable cats and dogs looking for a forever home.
        </p>
      </div>
      
      <PetFilters allPets={pets} />
    </div>
  );
}
