import type { Book } from './types';

export type SortKey = 'title' | 'price-asc' | 'price-desc' | 'rating' | 'year';

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'title', label: 'По названию' },
  { key: 'price-asc', label: 'Сначала дешёвые' },
  { key: 'price-desc', label: 'Сначала дорогие' },
  { key: 'rating', label: 'По рейтингу' },
  { key: 'year', label: 'По году (новые)' },
];

export type CatalogFilters = {
  query: string;
  genres: string[];
  minPrice: number | null;
  maxPrice: number | null;
  onlyInStock: boolean;
  sort: SortKey;
};

export const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  genres: [],
  minPrice: null,
  maxPrice: null,
  onlyInStock: false,
  sort: 'title',
};

function toNumber(value: string | null): number | null {
  if (value === null || value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function filtersFromParams(params: URLSearchParams): CatalogFilters {
  const sort = params.get('sort');
  return {
    query: params.get('q') ?? '',
    genres: params.getAll('genre'),
    minPrice: toNumber(params.get('min')),
    maxPrice: toNumber(params.get('max')),
    onlyInStock: params.get('stock') === '1',
    sort: SORT_OPTIONS.find((o) => o.key === sort)?.key ?? 'title',
  };
}

export function filtersToParams(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query !== '') params.set('q', filters.query);
  filters.genres.forEach((g) => params.append('genre', g));
  if (filters.minPrice !== null) params.set('min', String(filters.minPrice));
  if (filters.maxPrice !== null) params.set('max', String(filters.maxPrice));
  if (filters.onlyInStock) params.set('stock', '1');
  if (filters.sort !== 'title') params.set('sort', filters.sort);
  return params;
}

export function filterBooks(books: Book[], filters: CatalogFilters): Book[] {
  const q = filters.query.trim().toLowerCase();
  return books.filter((book) => {
    if (q !== '' && !book.title.toLowerCase().includes(q) && !book.author.toLowerCase().includes(q)) {
      return false;
    }
    if (filters.genres.length > 0 && !book.genres.some((g) => filters.genres.includes(g))) {
      return false;
    }
    if (filters.minPrice !== null && book.price < filters.minPrice) return false;
    if (filters.maxPrice !== null && book.price > filters.maxPrice) return false;
    if (filters.onlyInStock && !book.inStock) return false;
    return true;
  });
}

export function sortBooks(books: Book[], sort: SortKey): Book[] {
  const copy = [...books];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating);
    case 'year':
      return copy.sort((a, b) => b.year - a.year);
    default:
      return copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
}

export function applyFilters(books: Book[], filters: CatalogFilters): Book[] {
  return sortBooks(filterBooks(books, filters), filters.sort);
}

export function getGenres(books: Book[]): string[] {
  const all = books.flatMap((b) => b.genres);
  return [...new Set(all)].sort((a, b) => a.localeCompare(b, 'ru'));
}
