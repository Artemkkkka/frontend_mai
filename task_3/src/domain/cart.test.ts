import { describe, expect, it } from 'vitest';
import { addToCart, clampQuantity, removeLine, setLineQuantity, summarizeCart } from './cart';
import { discountPercent } from './pricing';
import type { Book } from './types';

function makeBook(id: string, price: number, oldPrice: number | null, inStock = true): Book {
  return { id, title: id, author: 'A', description: '', price, oldPrice, genres: ['Классика'], rating: 4, inStock, pages: 100, year: 2000, cover: '#000' };
}

const books = [makeBook('a', 1000, 1500), makeBook('b', 500, null), makeBook('c', 300, null, false)];

describe('корзина', () => {
  it('добавление новой позиции и суммирование количества у существующей', () => {
    const one = addToCart([], 'a', 2);
    expect(one).toEqual([{ productId: 'a', quantity: 2 }]);
    expect(addToCart(one, 'a', 3)).toEqual([{ productId: 'a', quantity: 5 }]);
  });

  it('не выходит ли за пределы 1–10', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(99)).toBe(10);
    expect(addToCart([{ productId: 'a', quantity: 9 }], 'a', 5)[0].quantity).toBe(10);
  });

  it('изменение количества и удаление позиции', () => {
    const lines = [{ productId: 'a', quantity: 1 }, { productId: 'b', quantity: 1 }];
    expect(setLineQuantity(lines, 'b', 4)[1].quantity).toBe(4);
    expect(removeLine(lines, 'a')).toEqual([{ productId: 'b', quantity: 1 }]);
  });

  it('считаются ли итоги и скидка', () => {
    const summary = summarizeCart([{ productId: 'a', quantity: 2 }, { productId: 'b', quantity: 1 }], books);
    expect(summary.count).toBe(3);
    expect(summary.subtotal).toBe(3500);
    expect(summary.total).toBe(2500);
    expect(summary.discount).toBe(1000);
    expect(summary.hasUnavailable).toBe(false);
  });

  it('фиксируется ли книга "не в наличии", игнор неизвестного id', () => {
    const summary = summarizeCart([{ productId: 'c', quantity: 1 }, { productId: 'zzz', quantity: 1 }], books);
    expect(summary.lines).toHaveLength(1);
    expect(summary.hasUnavailable).toBe(true);
  });
});

describe('цены', () => {
  it('расчёт процента скидки', () => {
    expect(discountPercent(books[0])).toBe(33);
    expect(discountPercent(books[1])).toBe(0);
  });
});
