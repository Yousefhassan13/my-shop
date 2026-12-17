import { createContext } from 'react';
import type { CartItem, Product } from '../../data/products.js';

export interface CartContextValue {
  cartItems: CartItem[];
  itemCount: number;
  total: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: CartItem['id']) => void;
  updateQuantity: (
    productId: CartItem['id'],
    amount: number
  ) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
