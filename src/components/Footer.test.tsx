import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders footer section', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    expect(footer).toHaveClass('py-12');
    expect(footer).toHaveClass('bg-secondary/50');
    expect(footer).toHaveClass('border-t');
    expect(footer).toHaveClass('border-primary');
  });

  it('renders brand name', () => {
    render(<Footer />);
    
    expect(screen.getByText('DevPortfolio')).toBeInTheDocument();
  });

  it('renders tagline', () => {
    render(<Footer />);
    
    expect(screen.getByText('Building beautiful, performant web experiences with a creative touch.')).toBeInTheDocument();
  });

  it('renders copyright with current year', () => {
    render(<Footer />);
    
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(`© ${currentYear} DevPortfolio. All rights reserved.`)).toBeInTheDocument();
  });

  it('renders GitHub social link', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    const githubLink = footer.querySelector('a[href="https://github.com"]');
    expect(githubLink).toBeInTheDocument();
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders LinkedIn social link', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    const linkedinLink = footer.querySelector('a[href="https://linkedin.com"]');
    expect(linkedinLink).toBeInTheDocument();
    expect(linkedinLink).toHaveAttribute('target', '_blank');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders Twitter social link', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    const twitterLink = footer.querySelector('a[href="https://twitter.com"]');
    expect(twitterLink).toBeInTheDocument();
    expect(twitterLink).toHaveAttribute('target', '_blank');
    expect(twitterLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders social icons', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    // Check for SVG icons (Github, Linkedin, Twitter from lucide-react)
    const githubIcon = footer.querySelector('a[href="https://github.com"] svg');
    const linkedinIcon = footer.querySelector('a[href="https://linkedin.com"] svg');
    const twitterIcon = footer.querySelector('a[href="https://twitter.com"] svg');
    
    expect(githubIcon).toBeInTheDocument();
    expect(linkedinIcon).toBeInTheDocument();
    expect(twitterIcon).toBeInTheDocument();
  });

  it('applies hover styles to social links', () => {
    render(<Footer />);
    
    const footer = screen.getByRole('contentinfo');
    const githubLink = footer.querySelector('a[href="https://github.com"]');
    expect(githubLink).toHaveClass('hover:text-primary');
    expect(githubLink).toHaveClass('transition-colors');
  });

  it('is centered on mobile and distributed on desktop', () => {
    render(<Footer />);
    
    const contentDiv = document.querySelector('footer .text-center');
    expect(contentDiv).toBeInTheDocument();
    
    const socialDiv = document.querySelector('footer .flex.flex-col.md\\:flex-row');
    expect(socialDiv).toBeInTheDocument();
  });
});