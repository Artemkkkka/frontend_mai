import { discountPercent, formatPrice } from '../domain/pricing';
import type { Book } from '../domain/types';

export function Price({ book }: { book: Book }) {
  const percent = discountPercent(book);
  return (
    <p className="price">
      <strong>{formatPrice(book.price)}</strong>
      {book.oldPrice !== null && percent > 0 && (
        <>
          {' '}
          <s className="old-price">{formatPrice(book.oldPrice)}</s>{' '}
          <span className="badge">−{percent}%</span>
        </>
      )}
    </p>
  );
}
