import type { DeliveryMethod } from './types';

export type FormValues = {
  name: string;
  email: string;
  phone: string;
  method: DeliveryMethod;
  city: string;
  address: string;
  comment: string;
};

export type FormErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'city' | 'address' | 'comment', string>
>;

export const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  phone: '',
  method: 'pickup',
  city: '',
  address: '',
  comment: '',
};

// Возвращает номер вида +79991234567 или null, если номер не российский
export function normalizePhone(raw: string): string | null {
  if (!/^[\d\s()+-]+$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
    return '+7' + digits.slice(1);
  }
  if (digits.length === 10 && digits[0] === '9') {
    return '+7' + digits;
  }
  return null;
}

export function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 60) {
    errors.name = 'Имя должно быть от 2 до 60 символов';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Введите корректный email';
  }
  if (normalizePhone(values.phone.trim()) === null) {
    errors.phone = 'Введите российский номер, например +7 (999) 123-45-67';
  }
  if (values.method === 'delivery') {
    if (values.city.trim() === '') errors.city = 'Укажите город';
    if (values.address.trim() === '') errors.address = 'Укажите адрес';
  }
  if (values.comment.length > 300) {
    errors.comment = 'Комментарий не длиннее 300 символов';
  }
  return errors;
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}
