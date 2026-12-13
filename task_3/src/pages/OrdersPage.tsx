import { Link } from 'react-router-dom';
import { Message } from '../components/Message';
import { formatDate, formatPrice } from '../domain/pricing';
import { useDocumentTitle } from '../useDocumentTitle';
import { loadOrders } from '../storage/storage';

export function OrdersPage() {
  useDocumentTitle('Мои заказы');
  const orders = loadOrders();

  if (orders.length === 0) {
    return (
      <Message
        title="Заказов пока нет"
        text="Здесь появятся ваши заказы после оформления."
        linkTo="/"
        linkText="Перейти в каталог"
      />
    );
  }

  return (
    <div>
      <h1>Мои заказы</h1>
      <ul className="cart-list">
        {[...orders].reverse().map((order) => (
          <li key={order.id} className="cart-line">
            <div>
              <Link to={`/order/${order.id}`}>Заказ №{order.number}</Link>
              <p className="muted">{formatDate(order.createdAt)}</p>
            </div>
            <p>
              Позиций: {order.items.length}, сумма: <strong>{formatPrice(order.total)}</strong>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
