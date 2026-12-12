import { describe, expect, it } from 'vitest';
import { EMPTY_FORM, hasErrors, normalizePhone, validateForm } from './validation';

describe('validateForm', () => {
  it('ошибки имени, email и телефона для пустой формы', () => {
    const errors = validateForm(EMPTY_FORM);
    expect(errors.name).toBeDefined();
    expect(errors.email).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.city).toBeUndefined();
  });

  it('наличие города и адреса для доставки', () => {
    const errors = validateForm({ ...EMPTY_FORM, method: 'delivery' });
    expect(errors.city).toBeDefined();
    expect(errors.address).toBeDefined();
  });

  it('корректная форма проходит', () => {
    const values = { ...EMPTY_FORM, name: 'Артём', email: 'artem@mail.ru', phone: '8 (995) 123-45-67' };
    expect(hasErrors(validateForm(values))).toBe(false);
  });
});

describe('normalizePhone', () => {
  it('привtltybt российски[] номеров к +7XXXXXXXXXX', () => {
    expect(normalizePhone('8 (995) 123-45-67')).toBe('+79951234567');
    expect(normalizePhone('+7 995 123 45 67')).toBe('+79951234567');
  });

  it('не российские номера и буквы долой', () => {
    expect(normalizePhone('12345')).toBeNull();
    expect(normalizePhone('abc')).toBeNull();
  });
});
