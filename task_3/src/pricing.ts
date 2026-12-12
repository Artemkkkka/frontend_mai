import type { Book } from './types';

const numberFormat = new Intl.NumberFormat('ru-RU');

export function formatPrice(value: number): string {
  return `${numberFormat.format(value)} ₽`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('ru-RU');
}

// Скидка считается на лету из price и oldPrice и нигде не хранится
export function discountPercent(book: Book): number {
  if (book.oldPrice === null || book.oldPrice <= book.price) return 0;
  return Math.round(((book.oldPrice - book.price) / book.oldPrice) * 100);
}
