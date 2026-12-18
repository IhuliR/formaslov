import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from './App';

jest.mock('./config', () => ({ ARCHIVE_MODE: true }));

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
});

test('shows archive status and hides authentication controls', async () => {
  localStorage.setItem('access_token', 'old-access-token');
  localStorage.setItem('refresh_token', 'old-refresh-token');

  render(<App />);

  expect(
    await screen.findByText('Formaslov — демонстрационная версия проекта.')
  ).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'Исходный код на GitHub' })
  ).toHaveAttribute('href', 'https://github.com/IhuliR/formaslov');
  expect(
    screen.queryByRole('link', { name: 'Зарегистрироваться' })
  ).not.toBeInTheDocument();
  expect(
    screen.queryByRole('link', { name: 'Войти' })
  ).not.toBeInTheDocument();

  await waitFor(() => {
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(localStorage.getItem('refresh_token')).toBeNull();
  });
});

test('redirects removed workspace routes to the archive landing page', async () => {
  window.history.pushState({}, '', '/register');
  render(<App />);

  expect(
    await screen.findByRole('heading', { name: 'Formaslov' })
  ).toBeInTheDocument();
  expect(document.querySelector('form')).not.toBeInTheDocument();
});

test('keeps the static demo read-only in demonstration mode', async () => {
  render(<App />);

  fireEvent.click(
    await screen.findByRole('link', { name: 'Посмотреть демо' })
  );

  expect(
    await screen.findByText(
      'Это статический пример: он не отправляет данные на сервер.'
    )
  ).toBeInTheDocument();
  expect(
    screen.queryByRole('button', { name: 'Скачать пример JSON' })
  ).not.toBeInTheDocument();
  expect(document.querySelector('form')).not.toBeInTheDocument();
});
