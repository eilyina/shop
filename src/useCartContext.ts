import type { CartContextInit } from './App.types';
import { CartContext } from './CartContext';
import { useContext } from 'react';

export const useCartContext = (): CartContextInit => {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error('Хук "useCartContext" должен использоваться внутри CartContext');
  }

  return context;
};
