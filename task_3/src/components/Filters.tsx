import { SORT_OPTIONS } from '../domain/catalog';
import type { CatalogFilters, SortKey } from '../domain/catalog';

type Props = {
  filters: CatalogFilters;
  genres: string[];
  onChange: (filters: CatalogFilters) => void;
  onReset: () => void;
};

function toPrice(value: string): number | null {
  return value === '' ? null : Number(value);
}

export function Filters({ filters, genres, onChange, onReset }: Props) {
  function toggleGenre(genre: string) {
    const next = filters.genres.includes(genre)
      ? filters.genres.filter((g) => g !== genre)
      : [...filters.genres, genre];
    onChange({ ...filters, genres: next });
  }

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()} aria-label="Фильтры каталога">
      <div className="field">
        <label htmlFor="search">Поиск по названию и автору</label>
        <input
          id="search"
          type="search"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
        />
      </div>

      <fieldset>
        <legend>Жанр</legend>
        {genres.map((genre) => (
          <label key={genre} className="inline">
            <input
              type="checkbox"
              checked={filters.genres.includes(genre)}
              onChange={() => toggleGenre(genre)}
            />
            {genre}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Цена, ₽</legend>
        <label className="inline">
          От
          <input
            type="number"
            min={0}
            value={filters.minPrice ?? ''}
            onChange={(e) => onChange({ ...filters, minPrice: toPrice(e.target.value) })}
          />
        </label>
        <label className="inline">
          До
          <input
            type="number"
            min={0}
            value={filters.maxPrice ?? ''}
            onChange={(e) => onChange({ ...filters, maxPrice: toPrice(e.target.value) })}
          />
        </label>
      </fieldset>

      <label className="inline">
        <input
          type="checkbox"
          checked={filters.onlyInStock}
          onChange={(e) => onChange({ ...filters, onlyInStock: e.target.checked })}
        />
        Только в наличии
      </label>

      <div className="field">
        <label htmlFor="sort">Сортировка</label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => {
            const found = SORT_OPTIONS.find((o) => o.key === e.target.value);
            const sort: SortKey = found ? found.key : 'title';
            onChange({ ...filters, sort });
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.key} value={o.key}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <button type="button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </form>
  );
}
