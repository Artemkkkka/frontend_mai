import data from '../data/books.json';
import type { Book } from '../domain/types';

// Каталог лежит в src/data/books.json, TypeScript проверяет его форму при сборке
export const books: Book[] = data;
