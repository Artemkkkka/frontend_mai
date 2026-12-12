import { describe, expect, it } from 'vitest';
import { summarizeCart } from './cart';
import { buildOrder, nextOrderNumber } from './order';
import type { Book } from './types';
import { EMPTY_FORM, hasErrors, normalizePhone, validateForm } from './validation';

const book: Book = { id: 'a', title: 'Книга', author: 'Автор', description: '', price: 800, oldPrice: 1000, genres: ['Классика'], rating: 4, inStock: true, pages: 10, year: 2000, cover: '#000' };

describe('валидация формы', () => {
  it('пустая форма отдаёт ошибки', () => {
    const errors = validateForm(EMPTY_FORM);
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.city).toBeUndefined();
  });

  it('город и адрес при доставке', () => {
    const errors = validateForm({ ...EMPTY_FORM, method: 'delivery' });
    expect(errors.city).toBeDefined();
    expect(errors.address).toBeDefined();
  });

  it('пропуск корректной формы', () => {
    const values = { ...EMPTY_FORM, name: 'Иван', email: 'artem@mail.ru', phone: '8 (995) 123-45-67' };
    expect(hasErrors(validateForm(values))).toBe(false);
  });

  it('нормализация телефона', () => {
    expect(normalizePhone('8 (995) 123-45-67')).toBe('+79951234567');
    expect(normalizePhone('+7 995 123 45 67')).toBe('+79951234567');
    expect(normalizePhone('12345')).toBeNull();
    expect(normalizePhone('abc')).toBeNull();
  });
});

describe('сборка заказа', () => {
  const summary = summarizeCart([{ productId: 'a', quantity: 2 }], [book]);
  const values = { ...EMPTY_FORM, name: 'Артём', email: 'artem@mail.ru', phone: '89951234567', city: 'Москва' };

  it('копирование цены и не сохраняет город для самовывоза', () => {
    const order = buildOrder(values, summary, [], new Date('2026-12-11T10:00:00Z'));
    expect(order.items[0].unitPrice).toBe(800);
    expect(order.total).toBe(1600);
    expect(order.discount).toBe(400);
    expect(order.customer.phone).toBe('+79951234567');
    expect(order.customer.city).toBeUndefined();
    expect(order.createdAt).toBe('2026-12-11T10:00:00.000Z');
  });

  it('присваивание нового номера каждому заказу', () => {
    const first = buildOrder(values, summary, [], new Date());
    const second = buildOrder(values, summary, [first], new Date());
    expect(nextOrderNumber([first])).toBe(2);
    expect(second.id).not.toBe(first.id);
  });
});
