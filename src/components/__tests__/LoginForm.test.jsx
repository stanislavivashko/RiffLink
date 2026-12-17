import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LoginForm from '../LoginForm';
import GuitaristCard from '../GuitaristCard'
import { MemoryRouter } from 'react-router-dom';

describe('логінформ компонент', () => {
  it('логін тест', () => {
    const handleSubmit = vi.fn();
    const { container } = render(<LoginForm onSubmit={handleSubmit} />);

    const emailInput = screen.getByPlaceholderText(/your@email.com/i);
    const passwordInput = container.querySelector('input[type="password"]');
    const form = container.querySelector('form');

    fireEvent.change(emailInput, { target: { value: 'student@uzhnu.edu.ua' } });
    fireEvent.change(passwordInput, { target: { value: 'secret123' } });
    fireEvent.submit(form);

    expect(handleSubmit).toHaveBeenCalledWith('student@uzhnu.edu.ua', 'secret123');
  });

  
});


/*describe('тест',()=>{
  it('тест',()=>{
    const mockGuitarist = {
      id:1,
      name:"James HeatField",
      genre:'Heavy Metal'
    }
    handletogle = vi.fn()
    render(
      <GuitaristCard {...mockGuitarist} onToggleFavorite={handletogle} isFavorite={true} />
    )
    expect(screen.getByTextText('James HeatField')).toBeInTheDocument();
    
  })
})*/

