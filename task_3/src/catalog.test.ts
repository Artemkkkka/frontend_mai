import { describe, expect, it } from 'vitest';
import { applyFilters, DEFAULT_FILTERS, filtersFromParams, filtersToParams } from './catalog';
import type { CatalogFilters } from './catalog';
import type { Book } from './types';

function makeBook(id: string, title: string, genre: string, price: number, inStock: boolean, rating: number): Book {
  return { id, title, author: 'Автор ' + id, description: '', price, oldPrice: null, genres: [genre], rating, inStock, pages: 100, year: 2000, cover: '#000' };
}

const books = [
  makeBook('1', 'Бета', 'Детектив', 300, true, 4.0),
  makeBook('2', 'Альфа', 'Классика', 100, false, 4.8),
  makeBook('3', 'Гамма', 'Классика', 200, true, 3.5),
];

describe('каталог', () => {
  it('поиск по названию без учёта регистра', () => {
    expect(applyFilters(books, { ...DEFAULT_FILTERS, query: 'альф' }).map((b) => b.id)).toEqual(['2']);
  });

  it('поиск по автору', () => {
    expect(applyFilters(books, { ...DEFAULT_FILTERS, query: 'автор 3' }).map((b) => b.id)).toEqual(['3']);
  });

  it('фильтр по жанру, цене, наличию', () => {
    const filters = { ...DEFAULT_FILTERS, genres: ['Классика'], onlyInStock: true, minPrice: 150, maxPrice: 250 };
    expect(applyFilters(books, filters).map((b) => b.id)).toEqual(['3']);
  });

  it('сортировка по цене и рейтингу', () => {
    expect(applyFilters(books, { ...DEFAULT_FILTERS, sort: 'price-asc' }).map((b) => b.id)).toEqual(['2', '3', '1']);
    expect(applyFilters(books, { ...DEFAULT_FILTERS, sort: 'price-desc' }).map((b) => b.id)).toEqual(['1', '3', '2']);
    expect(applyFilters(books, { ...DEFAULT_FILTERS, sort: 'rating' }).map((b) => b.id)).toEqual(['2', '1', '3']);
  });

  it('перевод фильтров в URL и обратно', () => {
    const filters: CatalogFilters = { ...DEFAULT_FILTERS, query: 'дюна', genres: ['Фантастика', 'Детектив'], onlyInStock: true, sort: 'price-desc' };
    expect(filtersFromParams(filtersToParams(filters))).toEqual(filters);
  });

  it('дефолтные значения в URL при невалиде', () => {
    const params = new URLSearchParams('sort=bad&min=abc');
    expect(filtersFromParams(params)).toEqual(DEFAULT_FILTERS);
  });
});
