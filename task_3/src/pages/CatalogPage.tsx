import { useSearchParams } from 'react-router-dom';
import { BookCard } from '../components/BookCard';
import { Filters } from '../components/Filters';
import { applyFilters, filtersFromParams, filtersToParams, getGenres } from '../domain/catalog';
import type { CatalogFilters } from '../domain/catalog';
import { useDocumentTitle } from '../useDocumentTitle';
import { books } from '../storage/catalog';

const genres = getGenres(books);

export function CatalogPage() {
  useDocumentTitle('Каталог');
  const [params, setParams] = useSearchParams();

  const filters = filtersFromParams(params);
  const visible = applyFilters(books, filters);

  function changeFilters(next: CatalogFilters) {
    setParams(filtersToParams(next), { replace: true });
  }

  function reset() {
    setParams(new URLSearchParams(), { replace: true });
  }

  return (
    <div className="catalog">
      <h1>Каталог</h1>
      <Filters filters={filters} genres={genres} onChange={changeFilters} onReset={reset} />
      <section aria-label="Список книг">
        {visible.length === 0 ? (
          <div className="message">
            <p>Ничего не найдено. Попробуйте изменить условия поиска.</p>
            <button type="button" onClick={reset}>
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <>
            <p className="muted">Найдено книг: {visible.length}</p>
            <div className="grid">
              {visible.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
