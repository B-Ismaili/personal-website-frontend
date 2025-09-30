import React from 'react';
import { render, screen } from '@testing-library/react';
import LoadingSpinner from '../LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status', { hidden: true });
    expect(spinner).toBeInTheDocument();
    expect(spinner.firstChild).toHaveClass('h-8', 'w-8');
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<LoadingSpinner size="sm" />);
    expect(screen.getByRole('status', { hidden: true }).firstChild).toHaveClass('h-4', 'w-4');

    rerender(<LoadingSpinner size="lg" />);
    expect(screen.getByRole('status', { hidden: true }).firstChild).toHaveClass('h-12', 'w-12');

    rerender(<LoadingSpinner size="xl" />);
    expect(screen.getByRole('status', { hidden: true }).firstChild).toHaveClass('h-16', 'w-16');
  });

  it('applies custom className', () => {
    render(<LoadingSpinner className="custom-class" />);
    const container = screen.getByRole('status', { hidden: true });
    expect(container).toHaveClass('custom-class');
  });
});

