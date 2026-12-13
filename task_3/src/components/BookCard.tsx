import { Link } from 'react-router-dom';
import type { Book } from '../domain/types';
import { useCart } from '../CartContext';
import { Cover } from './Cover';
import { Price } from './Price';

export function BookCard({ book }: { book: Book }) {
  const { add } = useCart();
  return (
    <article className="card">
      <Link to={`/product/${book.id}`} tabIndex={-1}>
        <Cover book={book} />
      </Link>
      <h2>
        <Link to={`/product/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="muted">{book.author}</p>
      <Price book={book} />
      <p>★ {book.rating.toFixed(1)}</p>
      {book.inStock ? (
        <button type="button" onClick={() => add(book.id, 1)} aria-label={`Добавить в корзину: ${book.title}`}>
          В корзину
        </button>
      ) : (
        <p className="out">Нет в наличии</p>
      )}
    </article>
  );
}
