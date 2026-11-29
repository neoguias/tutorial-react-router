import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

import App from './App';

const usuario = {
  login: 'edulazaro',
  name: 'Eduardo Lázaro',
  location: 'Andorra',
  blog: 'https://www.neoguias.com',
  followers: 42,
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderizar(ruta) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>,
  );
}

test('la ruta raíz muestra la página de inicio', () => {
  renderizar('/');

  expect(screen.getByRole('heading', { name: 'Página de inicio' })).toBeTruthy();
});

test('la ruta con nombre muestra los datos del usuario', async () => {
  const peticion = vi.fn().mockResolvedValue({ ok: true, json: async () => usuario });
  vi.stubGlobal('fetch', peticion);

  renderizar('/edulazaro');

  expect(screen.getByText('Cargando...')).toBeTruthy();
  expect(await screen.findByRole('heading', { name: 'edulazaro' })).toBeTruthy();
  expect(screen.getByText('Andorra')).toBeTruthy();
  expect(peticion.mock.calls[0][0]).toBe('https://api.github.com/users/edulazaro');
});

test('se navega de la página de inicio a la del usuario y se vuelve', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => usuario }));

  renderizar('/');

  fireEvent.click(screen.getByRole('link', { name: 'Proyectos de Edu' }));
  expect(await screen.findByRole('heading', { name: 'edulazaro' })).toBeTruthy();

  fireEvent.click(screen.getByRole('link', { name: 'Volver' }));
  expect(screen.getByRole('heading', { name: 'Página de inicio' })).toBeTruthy();
});

test('muestra un aviso si la API responde con un error', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));

  renderizar('/no-existe');

  expect(await screen.findByText('No se ha podido cargar el usuario no-existe.')).toBeTruthy();
});
