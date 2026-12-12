export const MAX_QUANTITY = 10;

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  oldPrice: number | null;
  genres: string[];
  rating: number;
  inStock: boolean;
  pages: number;
  year: number;
  cover: string;
};

export type CartLine = {
  productId: string;
  quantity: number
};

export type DeliveryMethod = 'pickup' | 'delivery';

export type Customer = {
  name: string;
  email: string;
  phone: string;
  method: DeliveryMethod;
  city?: string;
  address?: string;
  comment: string;
};

export type OrderItem = {
  productId: string;
  title: string;
  author: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  id: string;
  number: number;
  createdAt: string;
  items: OrderItem[];
  customer: Customer;
  subtotal: number;
  discount: number;
  total: number;
};
