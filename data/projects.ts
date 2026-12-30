export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string[];
  tech: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  period: string;
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Quantum Code Editor',
    description: 'A minimalist, distraction-free code editor built for developers who value speed and simplicity. Features real-time collaboration, AI-powered suggestions, and a custom terminal integration.',
    image: '/images/project1.png',
    category: ['Web', 'Desktop'],
    tech: ['React', 'Electron', 'TypeScript', 'Monaco Editor', 'Socket.io'],
    github: 'https://github.com/username/quantum-editor',
    demo: 'https://quantum-editor.com',
    featured: true,
    period: '2024'
  },
  {
    id: '2',
    title: 'Portfolio Analytics Engine',
    description: 'A real-time analytics dashboard for tracking portfolio performance with machine learning-enhanced insights. Features predictive modeling and automated rebalancing recommendations.',
    image: '/images/project2.png',
    category: ['Web'],
    tech: ['Next.js', 'D3.js', 'Python', 'TensorFlow', 'PostgreSQL'],
    github: 'https://github.com/username/portfolio-analytics',
    demo: 'https://analytics.portfolio',
    featured: true,
    period: '2023'
  },
  {
    id: '3',
    title: 'API Gateway Pro',
    description: 'A robust API gateway with rate limiting, authentication, and microservices orchestration. Built for high-performance, scalable applications with a beautiful admin panel.',
    image: '/images/project3.svg',
    category: ['Backend'],
    tech: ['Node.js', 'Express', 'Redis', 'MongoDB', 'GraphQL'],
    github: 'https://github.com/username/api-gateway',
    demo: 'https://gateway.example.com',
    featured: false,
    period: '2023'
  },
  {
    id: '4',
    title: 'Creative Landing Page',
    description: 'A custom-designed landing page for a design agency featuring WebGL animations, micro-interactions, and a fully responsive layout that adapts seamlessly across all devices.',
    image: '/images/project4.svg',
    category: ['Design', 'Web'],
    tech: ['Three.js', 'GSAP', 'CSS3', 'Vite', 'Tailwind'],
    github: 'https://github.com/username/landing-page',
    demo: 'https://design-agency.example.com',
    featured: true,
    period: '2022'
  }
];