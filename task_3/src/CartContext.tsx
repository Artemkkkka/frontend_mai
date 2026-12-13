import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { addToCart, countItems, removeLine, setLineQuantity } from './domain/cart';
import type { CartLine } from './domain/types';
import { loadCart, saveCart } from './storage/storage';

type CartApi = {
  lines: CartLine[];
  count: number;
  add: (productId: string, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadCart);

  function update(next: CartLine[]) {
    setLines(next);
    saveCart(next);
  }

  const api: CartApi = {
    lines,
    count: countItems(lines),
    add: (productId, quantity) => update(addToCart(lines, productId, quantity)),
    setQuantity: (productId, quantity) => update(setLineQuantity(lines, productId, quantity)),
    remove: (productId) => update(removeLine(lines, productId)),
    clear: () => update([]),
  };

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function useCart(): CartApi {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart нужно вызывать внутри CartProvider');
  return ctx;
}
