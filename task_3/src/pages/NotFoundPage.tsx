import { Message } from '../components/Message';
import { useDocumentTitle } from '../useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Страница не найдена');
  return (
    <Message
      title="404 — страница не найдена"
      text="Такого адреса в магазине нет."
      linkTo="/"
      linkText="Перейти в каталог"
    />
  );
}
