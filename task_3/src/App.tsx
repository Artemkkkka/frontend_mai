import { Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { NotFoundPage } from './NotFoundPage';
import { useDocumentTitle } from './useDocumentTitle';

function CatalogStub() {
  useDocumentTitle('Каталог');
  return <h1>Здесь будет каталог</h1>;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<CatalogStub />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
