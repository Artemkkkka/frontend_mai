import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Cover } from '../components/Cover';
import { Message } from '../components/Message';
import { Price } from '../components/Price';
import { MAX_QUANTITY } from '../domain/types';
import { useDocumentTitle } from '../useDocumentTitle';
import { useCart } from '../CartContext';
import { books } from '../storage/catalog';

const quantities = Array.from({ length: MAX_QUANTITY }, (_, i) => i + 1);

export function ProductPage() {
  const { id } = useParams();
  const book = books.find((b) => b.id === id);
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useDocumentTitle(book ? book.title : 'Товар не найден');

  if (!book) {
    return (
      <Message
        title="Товар не найден"
        text="Такой книги нет в каталоге."
        linkTo="/"
        linkText="Перейти в каталог"
      />
    );
  }

  function handleAdd() {
    if (!book) return;
    add(book.id, quantity);
    setAdded(true);
  }

  return (
    <article className="product">
      <Cover book={book} />
      <div>
        <h1>{book.title}</h1>
        <p className="muted">{book.author}</p>
        <Price book={book} />
        <p>{book.description}</p>
        <ul>
          <li>Жанры: {book.genres.join(', ')}</li>
          <li>Рейтинг: ★ {book.rating.toFixed(1)}</li>
          <li>Страниц: {book.pages}</li>
          <li>Год издания: {book.year}</li>
        </ul>

        {book.inStock ? (
          <div className="buy">
            <label htmlFor="quantity">Количество</label>
            <select
              id="quantity"
              value={quantity}
              onChange={(e) => {
                setQuantity(Number(e.target.value));
                setAdded(false);
              }}
            >
              {quantities.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
            <button type="button" onClick={handleAdd}>
              Добавить в корзину
            </button>
            {added && <p role="status">Добавлено в корзину</p>}
          </div>
        ) : (
          <p className="out">Нет в наличии — добавить эту книгу в корзину нельзя.</p>
        )}
      </div>
    </article>
  );
}
