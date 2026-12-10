import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LoginForm from '../LoginForm';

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