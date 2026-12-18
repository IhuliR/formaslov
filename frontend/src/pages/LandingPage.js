import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { ARCHIVE_MODE } from '../config';

function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <p className="eyebrow">Ручная разметка текстов</p>
        <h1>Formaslov</h1>
        <p className="landing-lead">
          {ARCHIVE_MODE
            ? 'Завершённый проект для ручной разметки русскоязычных текстов. Демонстрационная версия показывает интерфейс и реализованную архитектуру без приёма пользовательских данных.'
            : 'Загружайте тексты вручную или ZIP-архивом, выделяйте фрагменты, назначайте им метки и экспортируйте готовую разметку в JSON.'}
        </p>
        <div className="landing-actions">
          {ARCHIVE_MODE ? (
            <>
              <Link to="/demo" className="btn button-link">
                Посмотреть демо
              </Link>
              <a
                href="https://github.com/IhuliR/formaslov"
                target="_blank"
                rel="noreferrer"
                className="btn ghost button-link"
              >
                Исходный код на GitHub
              </a>
            </>
          ) : isAuthenticated && !isLoading ? (
            <>
              <Link to="/documents" className="btn button-link">
                Перейти к документам
              </Link>
              <Link to="/demo" className="btn ghost button-link">
                Посмотреть демо
              </Link>
            </>
          ) : (
            <>
              <Link to="/demo" className="btn button-link">
                Попробовать демо
              </Link>
              <Link to="/register" className="btn secondary button-link">
                Создать аккаунт
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="feature-grid" aria-label="Возможности Formaslov">
        <article className="feature-card">
          <span className="feature-number">01</span>
          <h2>
            {ARCHIVE_MODE ? 'Импорт материалов' : 'Загрузите материалы'}
          </h2>
          <p>
            {ARCHIVE_MODE
              ? 'В проекте реализованы ручное создание документов, загрузка .txt и ZIP-импорт .txt/.docx.'
              : 'Создайте документ вручную, выберите .txt или импортируйте ZIP с .txt/.docx.'}
          </p>
        </article>
        <article className="feature-card">
          <span className="feature-number">02</span>
          <h2>
            {ARCHIVE_MODE ? 'Разметка фрагментов' : 'Разметьте фрагменты'}
          </h2>
          <p>
            {ARCHIVE_MODE
              ? 'Реализованы выделение частей текста, абсолютные offsets и цветные метки.'
              : 'Выделяйте нужные части текста и назначайте им цветные метки.'}
          </p>
        </article>
        <article className="feature-card">
          <span className="feature-number">03</span>
          <h2>
            {ARCHIVE_MODE ? 'Фоновый экспорт' : 'Экспортируйте результат'}
          </h2>
          <p>
            {ARCHIVE_MODE
              ? 'Реализован JSON-экспорт через RabbitMQ и Celery с отслеживанием статуса.'
              : 'Запускайте JSON-экспорт и скачивайте готовый файл после обработки.'}
          </p>
        </article>
      </section>
    </main>
  );
}

export default LandingPage;
