import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext.js';

export function useCart() {
  const context = useContext(CartContext);

  if (context === null) {
    throw new Error(
      'useCart debe utilizarse dentro de CartProvider'
    );
  }

  return context;
}