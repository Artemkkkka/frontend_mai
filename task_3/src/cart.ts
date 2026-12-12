import { MAX_QUANTITY } from './types';
import type { Book, CartLine } from './types';

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function addToCart(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (!existing) {
    return [...lines, { productId, quantity: clampQuantity(quantity) }];
  }
  return lines.map((line) =>
    line.productId === productId
      ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
      : line,
  );
}

export function setLineQuantity(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  return lines.map((line) =>
    line.productId === productId ? { ...line, quantity: clampQuantity(quantity) } : line,
  );
}

export function removeLine(lines: CartLine[], productId: string): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export type DetailedLine = { book: Book; quantity: number; sum: number };

export type CartSummary = {
  lines: DetailedLine[];
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  hasUnavailable: boolean;
};

// Итоги считаются от актуальных цен каталога, в корзине хранятся только id и количество
export function summarizeCart(lines: CartLine[], books: Book[]): CartSummary {
  const detailed: DetailedLine[] = [];
  for (const line of lines) {
    const book = books.find((b) => b.id === line.productId);
    if (book) {
      detailed.push({ book, quantity: line.quantity, sum: book.price * line.quantity });
    }
  }
  const subtotal = detailed.reduce((s, l) => s + (l.book.oldPrice ?? l.book.price) * l.quantity, 0);
  const total = detailed.reduce((s, l) => s + l.sum, 0);
  return {
    lines: detailed,
    count: detailed.reduce((s, l) => s + l.quantity, 0),
    subtotal,
    discount: subtotal - total,
    total,
    hasUnavailable: detailed.some((l) => !l.book.inStock),
  };
}
