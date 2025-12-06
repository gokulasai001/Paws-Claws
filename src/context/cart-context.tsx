
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Pet } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export interface CartItem extends Pet {
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (pet: Pet) => void;
  removeFromCart: (petId: string) => void;
  updateQuantity: (petId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = (pet: Pet) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === pet.id);
      if (existingItem) {
        toast({
            title: `${pet.name} is already in your cart!`,
            description: "You can't add the same pet twice.",
        });
        return prevItems;
      }
      toast({
        title: 'Added to cart!',
        description: `${pet.name} has been added to your cart.`,
      });
      return [...prevItems, { ...pet, quantity: 1 }];
    });
  };

  const removeFromCart = (petId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== petId));
  };

  const updateQuantity = (petId: string, quantity: number) => {
    // For this marketplace, quantity will always be 1
    // but this is here for future-proofing
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
