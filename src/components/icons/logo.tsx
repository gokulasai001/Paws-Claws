import { PawPrint } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center gap-2 text-foreground', className)}>
      <PawPrint className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold tracking-wider">
        Paws & Claws
      </span>
    </div>
  );
};
