import Image from 'next/image';
import Link from 'next/link';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Pet } from '@/lib/types';
import { cn } from '@/lib/utils';

interface PetCardProps {
  pet: Pet;
  className?: string;
}

export function PetCard({ pet, className }: PetCardProps) {
  return (
    <Card className={cn('flex flex-col overflow-hidden transition-all hover:shadow-lg', className)}>
      <CardHeader className="p-0 relative">
        <Link href={`/pets/${pet.id}`} className="block">
          <Image
            src={pet.imageUrl}
            alt={pet.name}
            data-ai-hint={pet.imageHint}
            width={600}
            height={400}
            className="aspect-[3/2] w-full object-cover"
          />
        </Link>
        {pet.availabilityStatus === 'Sold' && (
          <Badge variant="destructive" className="absolute top-2 right-2">Sold</Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-2xl mb-1">
          <Link href={`/pets/${pet.id}`} className="hover:text-primary transition-colors">
            {pet.name}
          </Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground">{pet.breed}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold text-foreground">${pet.price.toLocaleString()}</p>
        <Button asChild disabled={pet.availabilityStatus === 'Sold'}>
          <Link href={`/pets/${pet.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
