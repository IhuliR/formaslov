import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import { ARCHIVE_MODE } from '../config';

function Layout() {
  return (
    <div className="app-shell">
      <Header />
      {ARCHIVE_MODE ? (
        <aside className="archive-banner" aria-label="Демонстрационный статус">
          <strong>Formaslov — демонстрационная версия проекта.</strong>{' '}
          Регистрация и загрузка пользовательских данных отключены.
          Исходный код доступен на{' '}
          <a
            href="https://github.com/IhuliR/formaslov"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </aside>
      ) : null}
      <div className="app-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default Layout;
