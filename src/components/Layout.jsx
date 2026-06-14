import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <div className="d-flex flex-column h-100">
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            Пользователи
          </Link>
        </div>
      </nav>

      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
    </div>
  );
}
