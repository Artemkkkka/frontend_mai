Сам:
- index.html
- .gitignore
- readme.md
- package.json без зависимостей
- types.ts (все типы)
- pricing.ts (formatPrice, discountPercent)
- cart.ts (кроме removeLine, countItems, чтобы хоть что-то было красиво)
- order.ts (nextOrderNumber)
- validation.ts	 (hasErrors)
- тесты для discountPercent, clampQuantity, removeLine, countItems, setLineQuantity
- storage/catalog.ts, storage/keys.ts
- storage/storage.ts (isCartLine, isOrder, loadCart, loadOrders)
- useDocumentTitle.ts
- Message.tsx
- NotFoundPage.tsx
- App.tsx, main.tsx

ИИ:
- tsconfig.json 
- vite.config.ts 
- eslint.config.js
- скелет домена, определение пула функций
- оставшиеся тесты
- books.json (наполнение примерами)
- остаток storage/storage.ts
- styles.css
- Layout.tsx
- CartContext.tsx

Команды запуска:
- Установка зависимостей ```npm install```
- Запуск в режиме разработки ```npm run dev```

- Запуск тестов ```npm test```
- Проверка линтеров ```npm run lint```
- Проверка типов ```npx tsc --noEmit```
- Проверка типов и сборка в dist ```npm run build```
- Запуск приложения ```npx vite preview ```
