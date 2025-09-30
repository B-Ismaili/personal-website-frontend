import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../ThemeProvider';
import ThemeToggle from '../ThemeToggle';
import useStore from '../../store/useStore';

// Mock the store
jest.mock('../../store/useStore');
const mockUseStore = useStore as jest.MockedFunction<typeof useStore>;

describe('ThemeToggle', () => {
  beforeEach(() => {
    mockUseStore.mockReturnValue({
      theme: 'light',
      setTheme: jest.fn(),
      toggleTheme: jest.fn(),
    } as any);
  });

  it('renders sun icon in light mode', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    
    const button = screen.getByRole('button', { name: /switch to dark mode/i });
    expect(button).toBeInTheDocument();
  });

  it('renders moon icon in dark mode', () => {
    mockUseStore.mockReturnValue({
      theme: 'dark',
      setTheme: jest.fn(),
      toggleTheme: jest.fn(),
    } as any);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    
    const button = screen.getByRole('button', { name: /switch to light mode/i });
    expect(button).toBeInTheDocument();
  });

  it('calls toggleTheme when clicked', () => {
    const mockToggleTheme = jest.fn();
    mockUseStore.mockReturnValue({
      theme: 'light',
      setTheme: jest.fn(),
      toggleTheme: mockToggleTheme,
    } as any);

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });
});

