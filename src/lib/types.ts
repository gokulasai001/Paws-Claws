export interface Pet {
  id: string;
  name: string;
  category: 'Dog' | 'Cat';
  breed: string;
  age: number; // in years
  price: number;
  healthStatus: string;
  imageUrl: string;
  imageHint: string;
  description: string;
  sellerId: string; // placeholder
  availabilityStatus: 'Available' | 'Sold';
}
