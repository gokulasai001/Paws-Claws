
'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { pets } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/context/cart-context';

export function generateStaticParams() {
  return pets.map((pet) => ({
    id: pet.id,
  }));
}

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const pet = pets.find((p) => p.id === params.id);
  const { addToCart } = useCart();

  if (!pet) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(pet);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="relative aspect-square md:aspect-auto">
          <Image
            src={pet.imageUrl}
            alt={pet.name}
            data-ai-hint={pet.imageHint}
            fill
            className="object-cover rounded-lg shadow-lg"
          />
           {pet.availabilityStatus === 'Sold' && (
            <Badge variant="destructive" className="absolute top-4 left-4 text-lg px-4 py-2">Sold</Badge>
          )}
        </div>
        
        <div>
          <h1 className="font-headline text-5xl md:text-6xl">{pet.name}</h1>
          <p className="text-xl text-muted-foreground mt-2">{pet.breed}</p>
          
          <div className="text-4xl font-bold text-primary my-6">₹{pet.price.toLocaleString()}</div>

          <p className="text-lg leading-relaxed">{pet.description}</p>
          
          <div className="my-8 space-y-4">
            <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold w-24">Category:</span>
              <span>{pet.category}</span>
            </div>
            <Separator />
            <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold w-24">Age:</span>
              <span>{pet.age} year{pet.age > 1 ? 's' : ''} old</span>
            </div>
            <Separator />
            <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold w-24">Health:</span>
              <span>{pet.healthStatus}</span>
            </div>
            <Separator />
             <div className="flex items-center gap-4 text-sm">
              <span className="font-semibold w-24">Status:</span>
              <Badge variant={pet.availabilityStatus === 'Available' ? 'secondary' : 'destructive'}>
                {pet.availabilityStatus}
              </Badge>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="flex-1" disabled={pet.availabilityStatus === 'Sold'} onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1">
              <Heart className="mr-2 h-5 w-5" />
              Add to Wishlist
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
