import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';

describe('Hero Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders hero section with name', () => {
    render(<Hero />);
    
    expect(screen.getByText('Hello, I\'m')).toBeInTheDocument();
    expect(screen.getByText('Alex Chen')).toBeInTheDocument();
  });

  it('renders typewriter text container', () => {
    render(<Hero />);
    
    // The typewriter element exists (text animates in via useEffect)
    expect(screen.getByTestId('hero-typewriter')).toBeInTheDocument();
  });

  it('renders CTA buttons', () => {
    render(<Hero />);
    
    expect(screen.getByRole('link', { name: /View My Work/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get In Touch/i })).toBeInTheDocument();
  });

  it('renders stats', () => {
    render(<Hero />);
    
    expect(screen.getByText('5+')).toBeInTheDocument();
    expect(screen.getByText('Years')).toBeInTheDocument();
    expect(screen.getByText('50+')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(screen.getByText('10K+')).toBeInTheDocument();
    expect(screen.getByText('Users')).toBeInTheDocument();
  });
});