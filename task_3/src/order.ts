import type { CartSummary } from './cart';
import type { Customer, Order } from './types';
import { normalizePhone } from './validation';
import type { FormValues } from './validation';

export function nextOrderNumber(orders: Order[]): number {
  return orders.reduce((max, order) => Math.max(max, order.number), 0) + 1;
}

// Собирает заказ-снимок: цены и данные книг копируются, дальше от каталога не зависят
export function buildOrder(
  values: FormValues,
  summary: CartSummary,
  existingOrders: Order[],
  now: Date,
): Order {
  const number = nextOrderNumber(existingOrders);
  const customer: Customer = {
    name: values.name.trim(),
    email: values.email.trim(),
    phone: normalizePhone(values.phone.trim()) ?? values.phone.trim(),
    method: values.method,
    comment: values.comment.trim(),
  };
  if (values.method === 'delivery') {
    customer.city = values.city.trim();
    customer.address = values.address.trim();
  }
  return {
    id: String(number),
    number,
    createdAt: now.toISOString(),
    items: summary.lines.map((line) => ({
      productId: line.book.id,
      title: line.book.title,
      author: line.book.author,
      unitPrice: line.book.price,
      quantity: line.quantity,
    })),
    customer,
    subtotal: summary.subtotal,
    discount: summary.discount,
    total: summary.total,
  };
}
