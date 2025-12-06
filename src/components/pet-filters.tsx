'use client';

import { useState, useMemo } from 'react';
import { PetCard } from './pet-card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import type { Pet } from '@/lib/types';

interface PetFiltersProps {
  allPets: Pet[];
}

export function PetFilters({ allPets }: PetFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [breed, setBreed] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 3000]);
  const [sortBy, setSortBy] = useState('price-asc');

  const breeds = useMemo(() => {
    const breedSet = new Set(allPets.map(p => p.breed));
    return ['all', ...Array.from(breedSet)];
  }, [allPets]);

  const filteredAndSortedPets = useMemo(() => {
    let filtered = allPets
      .filter(pet => pet.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .filter(pet => category === 'all' || pet.category === category)
      .filter(pet => breed === 'all' || pet.breed === breed)
      .filter(pet => pet.price >= priceRange[0] && pet.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }
    
    return filtered;
  }, [allPets, searchTerm, category, breed, priceRange, sortBy]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 p-6 bg-secondary rounded-lg">
        <Input 
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Dog">Dogs</SelectItem>
            <SelectItem value="Cat">Cats</SelectItem>
          </SelectContent>
        </Select>
        <Select value={breed} onValueChange={setBreed}>
          <SelectTrigger><SelectValue placeholder="Breed" /></SelectTrigger>
          <SelectContent>
            {breeds.map(b => <SelectItem key={b} value={b}>{b === 'all' ? 'All Breeds' : b}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="name-asc">Name: A to Z</SelectItem>
            <SelectItem value="name-desc">Name: Z to A</SelectItem>
          </SelectContent>
        </Select>
        <div className="md:col-span-2 lg:col-span-4">
          <Label>Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}</Label>
          <Slider
            min={0}
            max={3000}
            step={50}
            value={priceRange}
            onValueChange={(value) => setPriceRange(value)}
            className="mt-2"
          />
        </div>
      </div>
      
      {filteredAndSortedPets.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredAndSortedPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="font-headline text-3xl">No Friends Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}
