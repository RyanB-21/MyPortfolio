import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import Signin from './Signin';

// A pretend sign in, so the test doesn't need the real server
vi.mock('../AuthContext', () => ({
  useAuth: () => ({ signin: vi.fn() }),
}));

describe('Signin component', () => {
  it('shows the Sign In heading and button', () => {
    render(<MemoryRouter><Signin /></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Sign In' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('shows the email and password inputs', () => {
    const { container } = render(<MemoryRouter><Signin /></MemoryRouter>);
    expect(container.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="password"]')).toBeInTheDocument();
  });

  it('updates the email input as the user types', () => {
    const { container } = render(<MemoryRouter><Signin /></MemoryRouter>);
    const email = container.querySelector('input[name="email"]');
    fireEvent.change(email, { target: { value: 'admin@example.com' } });
    expect(email).toHaveValue('admin@example.com');
  });
});