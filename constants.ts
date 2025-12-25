
import { Project, Experience } from './types';

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/ayushman-kumar-mantri/',
  github: 'https://github.com/sir-ayushman',
  twitter: 'https://x.com/AyushmanMantri',
  email: 'mailto:ayushmankumarmantri@gmail.com'
};

// Updated Portrait image from Google Drive
export const PROFILE_IMAGE = "https://lh3.googleusercontent.com/d/1KZo1X4lM8jPQTwz9eeY91pamZy-xTjNm";

export const PROJECTS: Project[] = [
  {
    id: 'medscribe',
    title: 'MedScribe',
    category: 'AI Healthcare Tool',
    description: 'An intelligent medical documentation assistant that automates clinical note-taking and streamlines patient data entry using advanced AI models.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://github.com/sir-ayushman/MedScribe',
    tags: ['Next.js', 'Gemini API', 'Tailwind', 'Healthcare']
  },
  {
    id: '1',
    title: 'Aura Social',
    category: 'Full-Stack Web App',
    description: 'A minimalist social platform focusing on mental well-being and clean interactions using modern web technologies.',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://github.com/sir-ayushman',
    tags: ['React', 'Node.js', 'PostgreSQL']
  },
  {
    id: '2',
    title: 'Nexus Engine',
    category: 'Developer Tool',
    description: 'An AI-integrated code assistant that helps developers optimize React performance and architectural patterns.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://github.com/sir-ayushman',
    tags: ['Python', 'Go', 'LLMs']
  },
  {
    id: '3',
    title: 'Lumina Design System',
    category: 'UI/UX Design',
    description: 'A futuristic design system built for high-performance creative agency websites with focus on accessibility.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800&h=600',
    link: 'https://github.com/sir-ayushman',
    tags: ['Figma', 'React', 'Tailwind']
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'Trainity',
    role: 'Data Analyst Intern',
    period: 'Apr 2024 - Nov 2024',
    description: 'Leveraged Python, SQL, and visualization tools to transform raw data into actionable business intelligence. Engineered complex datasets to identify market trends, performed exploratory data analysis (EDA), and developed interactive dashboards to support strategic decision-making across departments.'
  },
  {
    company: 'Bharat Intern',
    role: 'Frontend Developer Intern',
    period: 'Apr 2023 - May 2023',
    description: 'Crafted sleek, high-performance user interfaces and clone applications using HTML, CSS, and JavaScript, focusing on component-based architecture and responsive design principles.'
  }
];

export const CERTIFICATIONS = [
  { name: 'React (Basic)', issuer: 'HackerRank', date: '2023' },
  { name: 'JavaScript (Basic)', issuer: 'HackerRank', date: '2023' },
  { name: 'SQL (Basic)', issuer: 'HackerRank', date: '2023' },
  { name: 'Problem Solving (Basic)', issuer: 'HackerRank', date: '2023' },
  { name: 'Frontend Developer (React)', issuer: 'HackerRank', date: '2023' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: '2022' }
];

export const SKILLS = [
  'TypeScript', 'React', 'Node.js', 'Next.js', 'Tailwind CSS', 
  'PostgreSQL', 'Docker', 'AWS', 'Generative AI', 'Figma', 'Go', 'Python', 'SQL', 'Tableau'
];
