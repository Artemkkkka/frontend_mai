import type { Book } from '../domain/types';

export function Cover({ book }: { book: Book }) {
  if (book.cover.startsWith('#')) {
    return (
      <div className="cover" style={{ background: book.cover }} aria-hidden="true">
        <span>{book.title}</span>
      </div>
    );
  }
  return <img className="cover" src={book.cover} alt={`Обложка: ${book.title}`} />;
}
