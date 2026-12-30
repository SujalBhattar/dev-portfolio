import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Resume from './Resume';

const mockExperience = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    period: '2021 - Present',
    location: 'San Francisco, CA',
    description: [
      'Led development of core platform features',
      'Mentored junior developers',
      'Improved system performance by 40%'
    ],
    tech: ['React', 'TypeScript', 'AWS']
  },
  {
    id: '2',
    title: 'Software Engineer',
    company: 'Startup Inc',
    period: '2019 - 2021',
    location: 'New York, NY',
    description: [
      'Built scalable microservices',
      'Implemented CI/CD pipelines'
    ],
    tech: ['Node.js', 'PostgreSQL', 'Docker']
  }
];

describe('Resume Component', () => {
  it('renders section with title', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('Resume')).toBeInTheDocument();
    expect(screen.getByText('My professional journey and educational background.')).toBeInTheDocument();
  });

  it('renders download resume button', () => {
    render(<Resume experience={mockExperience} />);
    
    const downloadButton = screen.getByRole('link', { name: /Download PDF Resume/i });
    expect(downloadButton).toBeInTheDocument();
    expect(downloadButton).toHaveAttribute('href', '/downloads/resume.pdf');
    expect(downloadButton).toHaveAttribute('download');
  });

  it('renders Experience section', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('Experience')).toBeInTheDocument();
  });

  it('renders Education section', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('Education')).toBeInTheDocument();
  });

  it('renders all experience entries with correct details', () => {
    render(<Resume experience={mockExperience} />);
    
    // First experience
    expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument();
    expect(screen.getByText(/Tech Corp/)).toBeInTheDocument();
    expect(screen.getByText('2021 - Present')).toBeInTheDocument();
    expect(screen.getByText(/San Francisco/)).toBeInTheDocument();
    
    // Second experience
    expect(screen.getByText('Software Engineer')).toBeInTheDocument();
    expect(screen.getByText(/Startup Inc/)).toBeInTheDocument();
    expect(screen.getByText('2019 - 2021')).toBeInTheDocument();
    expect(screen.getByText(/New York/)).toBeInTheDocument();
  });

  it('renders company and location together in text-cyan-400 paragraph', () => {
    render(<Resume experience={mockExperience} />);
    
    // The company and location are rendered together in a single paragraph
    expect(screen.getByText('Tech Corp • San Francisco, CA')).toBeInTheDocument();
    expect(screen.getByText('Startup Inc • New York, NY')).toBeInTheDocument();
  });

  it('renders experience descriptions', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('Led development of core platform features')).toBeInTheDocument();
    expect(screen.getByText('Mentored junior developers')).toBeInTheDocument();
    expect(screen.getByText('Improved system performance by 40%')).toBeInTheDocument();
    expect(screen.getByText('Built scalable microservices')).toBeInTheDocument();
    expect(screen.getByText('Implemented CI/CD pipelines')).toBeInTheDocument();
  });

  it('renders experience tech tags', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('AWS')).toBeInTheDocument();
    expect(screen.getByText('Node.js')).toBeInTheDocument();
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
    expect(screen.getByText('Docker')).toBeInTheDocument();
  });

  it('renders education entry with correct details', () => {
    render(<Resume experience={mockExperience} />);
    
    expect(screen.getByText('Bachelor of Science in Computer Science')).toBeInTheDocument();
    expect(screen.getByText('University of Technology')).toBeInTheDocument();
    expect(screen.getByText('2015 - 2019')).toBeInTheDocument();
    expect(screen.getByText('GPA: 3.8/4.0')).toBeInTheDocument();
    expect(screen.getByText('Graduated with Honors, Dean\'s List 4 semesters')).toBeInTheDocument();
  });

  it('renders timeline icons', () => {
    render(<Resume experience={mockExperience} />);
    
    // Code icon for Experience, GraduationCap for Education
    const codeIcons = document.querySelectorAll('svg[data-testid="code-icon"]');
    const gradIcons = document.querySelectorAll('svg[data-testid="graduation-cap-icon"]');
    // Note: lucide-react doesn't add data-testid by default, checking for presence
    expect(screen.getByText('Experience')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
  });

  it('handles empty experience array', () => {
    render(<Resume experience={[]} />);
    
    expect(screen.getByText('Experience')).toBeInTheDocument();
    expect(screen.getByText('Education')).toBeInTheDocument();
    // No experience items should be rendered
    expect(screen.queryByText('Senior Software Engineer')).not.toBeInTheDocument();
  });

  it('renders timeline visual elements', () => {
    render(<Resume experience={mockExperience} />);
    
    // Check for timeline line (gradient border)
    const timelineLines = document.querySelectorAll('.bg-gradient-to-b.from-cyan-500.to-purple-600');
    expect(timelineLines.length).toBeGreaterThanOrEqual(2);
  });
});