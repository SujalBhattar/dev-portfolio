export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  description?: string;
}

export const experience: Experience[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Tech Innovations Inc.',
    period: '2022 - Present',
    location: 'San Francisco, CA',
    description: [
      'Lead development of a full-stack SaaS platform serving 10,000+ users',
      'Implemented microservices architecture reducing server costs by 40%',
      'Mentored team of 5 junior developers and established best practices',
      'Designed and deployed CI/CD pipeline improving deployment frequency 3x'
    ],
    tech: ['React', 'Node.js', 'AWS', 'Docker', 'Kubernetes']
  },
  {
    id: '2',
    title: 'Software Developer',
    company: 'Digital Solutions Ltd.',
    period: '2020 - 2022',
    location: 'Austin, TX',
    description: [
      'Developed e-commerce platform with 2M+ monthly transactions',
      'Built real-time analytics dashboard for business intelligence',
      'Optimized application performance reducing load times by 60%',
      'Collaborated with design team to implement pixel-perfect UI'
    ],
    tech: ['React', 'Express', 'MongoDB', 'Redis', 'GraphQL']
  },
  {
    id: '3',
    title: 'Junior Developer',
    company: 'Startup Innovations',
    period: '2019 - 2020',
    location: 'Remote',
    description: [
      'Built MVP for startup product achieving 1,000+ signups in first month',
      'Implemented responsive UI components and mobile-first design',
      'Contributed to open-source projects with 500+ GitHub stars'
    ],
    tech: ['React', 'Firebase', 'Tailwind CSS', 'GitHub Actions']
  }
];

export const education: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Technology',
    period: '2015 - 2019',
    gpa: '3.8/4.0',
    description: 'Graduated with Honors, Dean\'s List 4 semesters'
  }
];