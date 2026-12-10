import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Catalog from '../Catalog';
import HHero from '../HHero';
import Footer from '../Footer';
import OrderForm from '../OrderForm';
import GuitaristCard from '../GuitaristCard';
import LoginFrom from '../LoginForm';

vi.mock('../../hooks/useGuitarists', () => ({
  useGuitarists: () => ({
    guitarists: [
      { id: 1, name: 'Олексій', genre: 'Metal', rate: 500, city: 'Ужгород', tuning: 'Drop D', avatar: '' },
    ],
    loading: false,
    error: null,
  }),
  useGuitaristById: () => ({
    guitarist: null,
    loading: false,
    error: null,
  }),
}));

describe('інші компоненти додатку', () => {
  it('рендер Catalog зі списком гітаристів', () => {
    render(
      <MemoryRouter>
        <Catalog favorites={[]} toggleFavorite={vi.fn()} />
      </MemoryRouter>
    );
    expect(screen.getByText('Олексій')).toBeInTheDocument();
  });

  it('рендери', () => {
    render(
      <MemoryRouter>
        <HHero />
        <OrderForm />
        <Footer />
      </MemoryRouter>
    );
    expect(document.querySelector('footer')).toBeInTheDocument();
  });
});


describe('гітарісткард компонент', () => {
  it('викликає онтоглфейворіт при кліку на сердечко', () => {
    const handleToggle = vi.fn();
    const mockGuitarist = {
      id: 1,
      name: 'Олексій',
      genre: 'Thrash Metal',
      rate: 500,
      city: 'Ужгород',
      tuning: 'Drop D',
      avatar: 'test.jpg',
    };

    render(
      <GuitaristCard
        {...mockGuitarist}
        onToggleFavorite={handleToggle}
        isFavorite={false}
      />
    );

    const toggleBtn = screen.getByText('🤍');
    expect(toggleBtn).toBeInTheDocument();

    fireEvent.click(toggleBtn);
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });
});

describe('LoginForm логінформ компонент', () => {
  it('передає введені емейл та пароль при відправці форми', () => {
    const handleSubmit = vi.fn();
    const { container } = render(<LoginFrom onSubmit={handleSubmit} />);

    const emailInput = container.querySelector('input[type="email"]');
    const passwordInput = container.querySelector('input[type="password"]');
    const form = container.querySelector('form');

    fireEvent.change(emailInput, { target: { value: 'email@gmail.com' } });
    fireEvent.change(passwordInput, { target: { value: '1001010101' } });
    fireEvent.submit(form);

    expect(handleSubmit).toHaveBeenCalledWith('email@gmail.com', '1001010101');
  });
});
/*
describe('GuitaristCard modal', () => {
  it('тест', () => {
    const handleToggle = vi.fn();
    render(
      <GuitaristCard
        {...mockGuitarist}
        onToggleFavorite={handleToggle}
        isFavorite={false}
      />
    );
    expect(screen.queryByText('🚀 Швидке замовлення')).not.toBeInTheDocument();
    const orderBtn = screen.getByText('Замовити');
    fireEvent.click(orderBtn);
    expect(screen.getByText('🚀 Швидке замовлення')).toBeInTheDocument();
    const closeBtn = screen.getByText('Закрити ✕');
    fireEvent.click(closeBtn);
    expect(screen.queryByText('🚀 Швидке замовлення')).not.toBeInTheDocument();
  });
})*/
