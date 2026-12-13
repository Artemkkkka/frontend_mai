import { Link } from 'react-router-dom';
import { Message } from '../components/Message';
import { summarizeCart } from '../domain/cart';
import { formatPrice } from '../domain/pricing';
import { MAX_QUANTITY } from '../domain/types';
import { useDocumentTitle } from '../useDocumentTitle';
import { useCart } from '../CartContext';
import { books } from '../storage/catalog';

const quantities = Array.from({ length: MAX_QUANTITY }, (_, i) => i + 1);

export function CartPage() {
  useDocumentTitle('Корзина');
  const { lines, setQuantity, remove } = useCart();
  const summary = summarizeCart(lines, books);

  if (summary.lines.length === 0) {
    return (
      <Message
        title="Корзина пуста"
        text="Добавьте книги из каталога."
        linkTo="/"
        linkText="Перейти в каталог"
      />
    );
  }

  return (
    <div>
      <h1>Корзина</h1>
      <ul className="cart-list">
        {summary.lines.map(({ book, quantity, sum }) => (
          <li key={book.id} className="cart-line">
            <div>
              <Link to={`/product/${book.id}`}>{book.title}</Link>
              <p className="muted">{book.author}</p>
              <p>Цена за штуку: {formatPrice(book.price)}</p>
            </div>
            <div>
              {book.inStock ? (
                <>
                  <label htmlFor={`qty-${book.id}`}>Количество</label>
                  <select
                    id={`qty-${book.id}`}
                    value={quantity}
                    onChange={(e) => setQuantity(book.id, Number(e.target.value))}
                  >
                    {quantities.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <>
                  <p>Количество: {quantity}</p>
                  <p className="out">Нет в наличии — удалите эту книгу, чтобы оформить заказ</p>
                </>
              )}
              <p>
                <strong>Сумма: {formatPrice(sum)}</strong>
              </p>
              <button type="button" onClick={() => remove(book.id)} aria-label={`Удалить из корзины: ${book.title}`}>
                Удалить
              </button>
            </div>
          </li>
        ))}
      </ul>

      <section className="totals" aria-label="Итого">
        <p>Товаров: {summary.count} шт.</p>
        <p>Сумма без скидки: {formatPrice(summary.subtotal)}</p>
        <p>Скидка: {formatPrice(summary.discount)}</p>
        <p>
          <strong>К оплате: {formatPrice(summary.total)}</strong>
        </p>
        <Link to="/checkout" className="button-link">
          Оформить заказ
        </Link>
      </section>
    </div>
  );
}
