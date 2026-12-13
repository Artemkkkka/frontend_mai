import { clampQuantity } from '../domain/cart';
import type { CartLine, Order } from '../domain/types';
import { STORAGE_KEYS } from './keys';

// Читает JSON из localStorage. Если ключа нет или JSON битый, возвращает null
function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage может быть недоступен, тогда просто не сохраняем
  }
}

// Проверяем по очереди: если что-то не так, сразу говорим «нет»
function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== 'object' || value === null) return false;
  if (!('productId' in value) || typeof value.productId !== 'string') return false;
  if (!('quantity' in value) || typeof value.quantity !== 'number') return false;
  return true;
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || typeof value.id !== 'string') return false;
  if (!('number' in value) || typeof value.number !== 'number') return false;
  if (!('createdAt' in value) || typeof value.createdAt !== 'string') return false;
  if (!('items' in value) || !Array.isArray(value.items)) return false;
  if (!('customer' in value) || typeof value.customer !== 'object' || value.customer === null) return false;
  if (!('total' in value) || typeof value.total !== 'number') return false;
  return true;
}

export function loadCart(): CartLine[] {
  const data = readJson(STORAGE_KEYS.cart);
  const result: CartLine[] = [];
  if (!Array.isArray(data)) return result;

  for (const item of data) {
    if (isCartLine(item)) {
      result.push({ productId: item.productId, quantity: clampQuantity(item.quantity) });
    }
  }
  return result;
}

export function saveCart(lines: CartLine[]): void {
  writeJson(STORAGE_KEYS.cart, lines);
}

export function loadOrders(): Order[] {
  const data = readJson(STORAGE_KEYS.orders);
  const result: Order[] = [];
  if (!Array.isArray(data)) return result;

  for (const item of data) {
    if (isOrder(item)) {
      result.push(item);
    }
  }
  return result;
}

export function saveOrders(orders: Order[]): void {
  writeJson(STORAGE_KEYS.orders, orders);
}
