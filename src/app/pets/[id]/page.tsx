
import { notFound } from 'next/navigation';
import { pets } from '@/lib/data';
import { PetDetailClientPage } from './pet-detail-client-page';

export function generateStaticParams() {
  return pets.map((pet) => ({
    id: pet.id,
  }));
}

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const pet = pets.find((p) => p.id === params.id);
  
  if (!pet) {
    notFound();
  }

  return <PetDetailClientPage pet={pet} />;
}
