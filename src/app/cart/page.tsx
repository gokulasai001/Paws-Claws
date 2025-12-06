import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  // This is a placeholder. In a real app, you'd fetch cart items.
  const items = [];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl">Your Cart</h1>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
          <h3 className="mt-4 text-2xl font-semibold">Your cart is empty</h3>
          <p className="mt-2 text-muted-foreground">Looks like you haven&apos;t added any friends yet.</p>
          <Button asChild className="mt-6">
            <Link href="/pets">Browse Pets</Link>
          </Button>
        </div>
      ) : (
        <div>{/* Placeholder for cart items list */}</div>
      )}
    </div>
  );
}
