import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from '../ReButton';

describe('ReButton component', () => {
  it('тест баттону', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Замовити</Button>);

    const btn = screen.getByText('Замовити');
    expect(btn).toBeInTheDocument();

    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});