import { useParams } from 'react-router-dom';
import { Message } from '../components/Message';
import { formatDate, formatPrice } from '../domain/pricing';
import { useDocumentTitle } from '../useDocumentTitle';
import { loadOrders } from '../storage/storage';

export function OrderPage() {
  const { id } = useParams();
  const order = loadOrders().find((o) => o.id === id);
  useDocumentTitle(order ? `Заказ №${order.number}` : 'Заказ не найден');

  if (!order) {
    return (
      <Message
        title="Заказ не найден"
        text="Заказа с таким номером нет в этом браузере."
        linkTo="/orders"
        linkText="К истории заказов"
      />
    );
  }

  const { customer } = order;
  return (
    <div>
      <h1>Заказ №{order.number}</h1>
      <p>Дата: {formatDate(order.createdAt)}</p>

      <h2>Состав заказа</h2>
      <ul className="cart-list">
        {order.items.map((item) => (
          <li key={item.productId} className="cart-line">
            <div>
              <strong>{item.title}</strong>
              <p className="muted">{item.author}</p>
            </div>
            <p>
              {formatPrice(item.unitPrice)} × {item.quantity} = {formatPrice(item.unitPrice * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <h2>Покупатель</h2>
      <p>{customer.name}</p>
      <p>{customer.email}</p>
      <p>{customer.phone}</p>
      <p>
        Получение: {customer.method === 'pickup' ? 'самовывоз' : `доставка, ${customer.city}, ${customer.address}`}
      </p>
      {customer.comment !== '' && <p>Комментарий: {customer.comment}</p>}

      <section className="totals" aria-label="Итого">
        <p>Сумма без скидки: {formatPrice(order.subtotal)}</p>
        <p>Скидка: {formatPrice(order.discount)}</p>
        <p>
          <strong>Итого: {formatPrice(order.total)}</strong>
        </p>
      </section>
    </div>
  );
}
