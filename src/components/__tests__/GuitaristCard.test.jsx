import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import GuitaristCard from '../GuitaristCard';

const mockGuitarist = {
  id: 1,
  name: 'Олексій',
  genre: 'Heavy / Thrash Metal',
  rate: 500,
  city: 'Ужгород',
  tuning: 'Drop D',
  avatar: 'https://example.com/avatar.jpg',
};

describe('GuitaristCard component', () => {
  it('тест гуітаріст кард', () => {
    render(
      <MemoryRouter>
        <GuitaristCard {...mockGuitarist} isFavorite={false} toggleFavorite={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText('Олексій')).toBeInTheDocument();
    expect(screen.getByText(/Ужгород/)).toBeInTheDocument();
    expect(screen.getByText(/Heavy \/ Thrash Metal/)).toBeInTheDocument();
    expect(screen.getByText(/500/)).toBeInTheDocument();
  });
});