import { MAX_QUANTITY } from './types';
import type { Book, CartLine } from './types';

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  let result = Math.floor(quantity);
  if (result < 1) result = 1;
  if (result > MAX_QUANTITY) result = MAX_QUANTITY;
  return result;
}

export function addToCart(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  const result: CartLine[] = [];
  let found = false;
  for (const line of lines) {
    if (line.productId === productId) {
      result.push({ productId: line.productId, quantity: clampQuantity(line.quantity + quantity) });
      found = true;
    } else {
      result.push(line);
    }
  }
  if (!found) {
    result.push({ productId, quantity: clampQuantity(quantity) });
  }
  return result;
}

export function setLineQuantity(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  const result: CartLine[] = [];
  for (const line of lines) {
    if (line.productId === productId) {
      result.push({ productId: line.productId, quantity: clampQuantity(quantity) });
    } else {
      result.push(line);
    }
  }
  return result;
}

export function removeLine(lines: CartLine[], productId: string): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export type DetailedLine = {
  book: Book;
  quantity: number;
  sum: number
};

export type CartSummary = {
  lines: DetailedLine[];
  count: number;
  subtotal: number;
  discount: number;
  total: number;
  hasUnavailable: boolean;
};


function findBook(books: Book[], id: string): Book | undefined {
  for (const book of books) {
    if (book.id === id) return book;
  }
  return undefined;
}

export function summarizeCart(lines: CartLine[], books: Book[]): CartSummary {
  const detailed: DetailedLine[] = [];
  let count = 0;
  let subtotal = 0
  let total = 0;
  let hasUnavailable = false;

  for (const line of lines) {
    const book = findBook(books, line.productId);
    if (book === undefined) continue;

    const sum = book.price * line.quantity;
    detailed.push({ book, quantity: line.quantity, sum });

    count += line.quantity;
    total += sum;
    if (book.oldPrice !== null) {
      subtotal += book.oldPrice * line.quantity;
    } else {
      subtotal += book.price * line.quantity;
    }
    if (!book.inStock) hasUnavailable = true;
  }

  return { lines: detailed, count, subtotal, discount: subtotal - total, total, hasUnavailable };
}
