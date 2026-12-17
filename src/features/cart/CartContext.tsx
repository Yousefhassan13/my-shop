import {
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import type { CartItem, Product } from '../../data/products.js';
import { CartItemsSchema } from '../../utils/schemas.js';
import { readStorage, writeStorage } from '../../utils/storage.js';
import { CartContext, type CartContextValue } from './cart-context.js';

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: CartItem['id'] }
  | {
      type: 'UPDATE_QUANTITY';
      payload: { productId: CartItem['id']; amount: number };
    }
  | { type: 'CLEAR_CART' };

function cartReducer(
  cartItems: CartItem[],
  action: CartAction
): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = cartItems.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        return cartItems.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...cartItems, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE_ITEM':
      return cartItems.filter((item) => item.id !== action.payload);
    case 'UPDATE_QUANTITY':
      return cartItems
        .map((item) => {
          if (item.id !== action.payload.productId) return item;

          const newQuantity = item.quantity + action.payload.amount;
          return newQuantity <= 0
            ? null
            : { ...item, quantity: newQuantity };
        })
        .filter((item) => item !== null);
    case 'CLEAR_CART':
      return [];
  }
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartItems, dispatch] = useReducer(
    cartReducer,
    undefined,
    () => readStorage('cart', [], CartItemsSchema)
  );

  useEffect(() => {
    writeStorage('cart', cartItems, CartItemsSchema);
  }, [cartItems]);

  const itemCount = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const total = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      cartItems,
      itemCount,
      total,
      addToCart: (product) =>
        dispatch({ type: 'ADD_ITEM', payload: product }),
      removeFromCart: (productId) =>
        dispatch({ type: 'REMOVE_ITEM', payload: productId }),
      updateQuantity: (productId, amount) =>
        dispatch({
          type: 'UPDATE_QUANTITY',
          payload: { productId, amount },
        }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }),
    [cartItems, itemCount, total]
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}
