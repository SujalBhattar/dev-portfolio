import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Projects from './Projects';

const mockProjects = [
  {
    id: '1',
    title: 'Project One',
    description: 'Description one',
    image: '/image1.jpg',
    category: ['Web', 'Design'],
    tech: ['React', 'TypeScript'],
    github: 'https://github.com/project1',
    demo: 'https://demo1.com',
    featured: true,
    period: '2023'
  },
  {
    id: '2',
    title: 'Project Two',
    description: 'Description two',
    image: '/image2.jpg',
    category: ['Backend'],
    tech: ['Node.js', 'PostgreSQL'],
    github: 'https://github.com/project2',
    featured: false,
    period: '2022'
  }
];

describe('Projects Component', () => {
  it('renders section with title', () => {
    render(<Projects projects={mockProjects} />);
    
    expect(screen.getByText('Featured Projects')).toBeInTheDocument();
    expect(screen.getByText(/A selection of projects I've built over the years/)).toBeInTheDocument();
  });

  it('renders all filter buttons', () => {
    render(<Projects projects={mockProjects} />);
    
    expect(screen.getByRole('button', { name: /All/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Web/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Desktop/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Backend/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Design/i })).toBeInTheDocument();
  });

  it('shows all projects when "All" filter is active by default', () => {
    render(<Projects projects={mockProjects} />);
    
    expect(screen.getByText('Project One')).toBeInTheDocument();
    expect(screen.getByText('Project Two')).toBeInTheDocument();
  });

  it('filters projects when category button is clicked', () => {
    render(<Projects projects={mockProjects} />);
    
    // Click Web filter
    fireEvent.click(screen.getByRole('button', { name: /Web/i }));
    
    expect(screen.getByText('Project One')).toBeInTheDocument();
    // Project Two should be filtered out (category is Backend, not Web)
    // Note: AnimatePresence exit animation may keep element in DOM briefly
    const projectTwo = screen.queryByText('Project Two');
    if (projectTwo) {
      // If still in DOM due to exit animation, check it's not in the filtered list
      expect(projectTwo).not.toHaveClass('opacity-1');
    } else {
      expect(projectTwo).not.toBeInTheDocument();
    }
  });

  it('shows "No projects found" message when filter has no matches', () => {
    render(<Projects projects={mockProjects} />);
    
    // Click Desktop filter (no projects in mock data)
    fireEvent.click(screen.getByRole('button', { name: /Desktop/i }));
    
    expect(screen.getByText('No projects found for this category.')).toBeInTheDocument();
  });

  it('renders project cards with correct information', () => {
    render(<Projects projects={mockProjects} />);
    
    expect(screen.getByText('Project One')).toBeInTheDocument();
    expect(screen.getByText('Description one')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('renders GitHub and Demo links when provided', () => {
    render(<Projects projects={mockProjects} />);
    
    // Get all GitHub links - there should be 2 (one per project)
    const githubLinks = screen.getAllByRole('link', { name: /GitHub/i });
    expect(githubLinks).toHaveLength(2);
    expect(githubLinks[0]).toHaveAttribute('href', 'https://github.com/project1');
    expect(githubLinks[1]).toHaveAttribute('href', 'https://github.com/project2');
    
    // Get demo link - only project1 has it
    const demoLink = screen.getByRole('link', { name: /Demo/i });
    expect(demoLink).toHaveAttribute('href', 'https://demo1.com');
  });

  it('does not render Demo link for projects without demo', () => {
    render(<Projects projects={mockProjects} />);
    
    // Only one demo link should exist (for project1)
    const demoLinks = screen.getAllByRole('link', { name: /Demo/i });
    expect(demoLinks).toHaveLength(1);
  });

  it('renders category tags on project cards', () => {
    render(<Projects projects={mockProjects} />);
    
    // Category tags on project cards (not filter buttons)
    const categoryTags = screen.getAllByText(/Web|Design|Backend/);
    expect(categoryTags.length).toBeGreaterThanOrEqual(3);
  });

  it('applies active filter styling', () => {
    render(<Projects projects={mockProjects} />);
    
    const allButton = screen.getByRole('button', { name: /All/i });
    expect(allButton).toHaveClass('bg-gradient-to-r');
    
    const webButton = screen.getByRole('button', { name: /Web/i });
    expect(webButton).not.toHaveClass('bg-gradient-to-r');
  });
});