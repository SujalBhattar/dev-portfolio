export interface Skill {
  name: string;
  level: number;
  category: string;
  icon?: string;
  color: string;
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 95, category: 'frontend', color: '#61dafb' },
  { name: 'TypeScript', level: 90, category: 'frontend', color: '#3178c6' },
  { name: 'Next.js', level: 85, category: 'frontend', color: '#19fbe5' },
  { name: 'Vue.js', level: 80, category: 'frontend', color: '#42b883' },
  { name: 'CSS/SCSS', level: 95, category: 'frontend', color: '#563d7c' },
  
  // Backend
  { name: 'Node.js', level: 90, category: 'backend', color: '#6852a2' },
  { name: 'Express', level: 85, category: 'backend', color: '#000000' },
  { name: 'Python', level: 80, category: 'backend', color: '#ffd54f' },
  { name: 'PostgreSQL', level: 85, category: 'backend', color: '#336791' },
  { name: 'MongoDB', level: 80, category: 'backend', color: '#47a248' },
  
  // Tools
  { name: 'Git', level: 95, category: 'tools', color: '#f05132' },
  { name: 'Docker', level: 90, category: 'tools', color: '#2496ed' },
  { name: 'AWS', level: 85, category: 'tools', color: '#ff9900' },
  { name: 'Vercel', level: 80, category: 'tools', color: '#000000' },
  { name: 'Figma', level: 75, category: 'tools', color: '#f2f2f2' }
];