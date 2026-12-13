import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field } from '../components/Field';
import { Message } from '../components/Message';
import { summarizeCart } from '../domain/cart';
import { buildOrder } from '../domain/order';
import { formatPrice } from '../domain/pricing';
import type { DeliveryMethod } from '../domain/types';
import { EMPTY_FORM, hasErrors, validateForm } from '../domain/validation';
import type { FormErrors, FormValues } from '../domain/validation';
import { useDocumentTitle } from '../useDocumentTitle';
import { useCart } from '../CartContext';
import { books } from '../storage/catalog';
import { loadOrders, saveOrders } from '../storage/storage';

const METHODS: DeliveryMethod[] = ['pickup', 'delivery'];

export function CheckoutPage() {
  useDocumentTitle('Оформление заказа');
  const navigate = useNavigate();
  const { lines, clear } = useCart();
  const summary = summarizeCart(lines, books);

  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues({ ...values, [key]: value });
  }

  const isEmpty = summary.lines.length === 0;
  const blocked = isEmpty || summary.hasUnavailable;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (blocked) return;
    const found = validateForm(values);
    setErrors(found);
    if (hasErrors(found)) return;

    const orders = loadOrders();
    const order = buildOrder(values, summary, orders, new Date());
    saveOrders([...orders, order]);
    clear();
    navigate(`/order/${order.id}`);
  }

  if (isEmpty) {
    return (
      <Message
        title="Оформление заказа"
        text="Корзина пуста, оформлять нечего."
        linkTo="/"
        linkText="Перейти в каталог"
      />
    );
  }

  return (
    <div>
      <h1>Оформление заказа</h1>
      <form onSubmit={handleSubmit} noValidate className="checkout">
        <Field id="name" label="Имя" value={values.name} error={errors.name} onChange={(v) => setField('name', v)} />
        <Field id="email" label="Email" type="email" value={values.email} error={errors.email} onChange={(v) => setField('email', v)} />
        <Field id="phone" label="Телефон" type="tel" value={values.phone} error={errors.phone} onChange={(v) => setField('phone', v)} />

        <fieldset>
          <legend>Способ получения</legend>
          {METHODS.map((method) => (
            <label key={method} className="inline">
              <input
                type="radio"
                name="method"
                value={method}
                checked={values.method === method}
                onChange={() => setField('method', method)}
              />
              {method === 'pickup' ? 'Самовывоз' : 'Доставка'}
            </label>
          ))}
        </fieldset>

        {values.method === 'delivery' && (
          <>
            <Field id="city" label="Город" value={values.city} error={errors.city} onChange={(v) => setField('city', v)} />
            <Field id="address" label="Адрес" value={values.address} error={errors.address} onChange={(v) => setField('address', v)} />
          </>
        )}

        <Field id="comment" label="Комментарий (необязательно)" multiline value={values.comment} error={errors.comment} onChange={(v) => setField('comment', v)} />

        <p>
          <strong>К оплате: {formatPrice(summary.total)}</strong>
        </p>
        {summary.hasUnavailable && (
          <p className="error">В корзине есть книга, которой нет в наличии. Удалите её в корзине.</p>
        )}
        <button type="submit" disabled={blocked}>
          Подтвердить заказ
        </button>
      </form>
    </div>
  );
}
