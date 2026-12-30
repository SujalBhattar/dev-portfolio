import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from './About';

const mockSkills = [
  { name: 'React', level: 90, category: 'frontend', color: '#61dafb' },
  { name: 'TypeScript', level: 85, category: 'frontend', color: '#3178c6' },
  { name: 'Node.js', level: 80, category: 'backend', color: '#339933' },
  { name: 'PostgreSQL', level: 75, category: 'backend', color: '#4169e1' },
  { name: 'Git', level: 95, category: 'tools', color: '#f05032' },
  { name: 'Docker', level: 70, category: 'tools', color: '#2496ed' }
];

describe('About Component', () => {
  it('renders section with title', () => {
    render(<About skills={mockSkills} />);
    
    expect(screen.getByText('About Me')).toBeInTheDocument();
    expect(screen.getByText('I\'m a passionate software engineer with a keen eye for detail and a love for building elegant solutions.')).toBeInTheDocument();
  });

  it('renders profile image', () => {
    render(<About skills={mockSkills} />);
    
    const profileImage = screen.getByAltText('Profile');
    expect(profileImage).toBeInTheDocument();
    expect(profileImage).toHaveAttribute('src', '/images/profile.svg');
  });

  it('renders Skills & Expertise heading', () => {
    render(<About skills={mockSkills} />);
    
    expect(screen.getByText('Skills & Expertise')).toBeInTheDocument();
    expect(screen.getByText('I work with a variety of technologies to build robust, scalable applications.')).toBeInTheDocument();
  });

  it('renders all skill categories', () => {
    render(<About skills={mockSkills} />);
    
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.getByText('Tools')).toBeInTheDocument();
  });

  it('renders skills with correct names and levels', () => {
    render(<About skills={mockSkills} />);
    
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('80%')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
    expect(screen.getByText('Git')).toBeInTheDocument();
    expect(screen.getByText('95%')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
    expect(screen.getByText('70%')).toBeInTheDocument();
  });

  it('renders skill progress bars', () => {
    render(<About skills={mockSkills} />);
    
    // Progress bars are div elements with h-full class inside the progress container
    const progressContainers = document.querySelectorAll('.w-full.bg-tertiary.rounded-full.h-2.overflow-hidden');
    expect(progressContainers).toHaveLength(6);
    
    const progressBars = document.querySelectorAll('.h-full.rounded-full[style*="width"]');
    expect(progressBars).toHaveLength(6);
  });

  it('filters skills by category correctly', () => {
    render(<About skills={mockSkills} />);
    
    // Frontend skills
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    
    // Backend skills
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
    
    // Tools skills
    expect(screen.getByText('Git')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
  });

  it('renders decorative elements', () => {
    render(<About skills={mockSkills} />);
    
    // Pulse animation circles
    const pulseElements = document.querySelectorAll('.animate-pulse');
    expect(pulseElements.length).toBeGreaterThanOrEqual(2);
  });

  it('handles empty skills array', () => {
    render(<About skills={[]} />);
    
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.getByText('Tools')).toBeInTheDocument();
    // No skill items should be rendered
    expect(screen.queryByText('React')).not.toBeInTheDocument();
  });
});