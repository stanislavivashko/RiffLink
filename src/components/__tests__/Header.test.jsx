import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Header from '../Header';

describe('Header component', () => {
  it('показує кнопку Логін, якщо користувач не авторизований', () => {
    render(
      <MemoryRouter>
        <Header isLoggedIn={false} user={null} onLogout={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText('Логін')).toBeInTheDocument();
    expect(screen.getByText('Каталог гітаристів')).toBeInTheDocument();
  });

  it('показує пошту користувача та викликає onLogout при натисканні Вийти', () => {
    const handleLogout = vi.fn();
    render(
      <MemoryRouter>
        <Header
          isLoggedIn={true}
          user={{ email: 'rocker@rifflink.ua' }}
          onLogout={handleLogout}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('rocker@rifflink.ua')).toBeInTheDocument();

    const logoutBtn = screen.getByText('Вийти');
    fireEvent.click(logoutBtn);
    expect(handleLogout).toHaveBeenCalledTimes(1);
  });
});