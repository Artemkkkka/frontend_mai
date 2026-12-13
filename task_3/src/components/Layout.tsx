import { Link, NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../CartContext';

export function Layout() {
  const { count } = useCart();
  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          Почитайка
        </Link>
        <nav className="nav" aria-label="Основное меню">
          <NavLink to="/cart">Корзина ({count})</NavLink>
          <NavLink to="/orders">Мои заказы</NavLink>
        </nav>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </>
  );
}
