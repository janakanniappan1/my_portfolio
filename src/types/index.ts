export type ProjectCategory = 'ALL' | 'AI / ML' | 'WEB' | 'MOBILE';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: 'AI / ML' | 'WEB' | 'MOBILE';
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  howItWorks?: string[];
  architecture: string[];
  features: string[];
  technologies: string[];
  role?: string;
  outcome: string;
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  previewType: 'uniswap' | 'ocr' | 'cga' | 'fakenews' | 'packcheck' | 'clauseguard' | 'sentinel' | 'solarsight' | 'ocrweb';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    icon: string;
    highlight?: boolean;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'CERTIFICATION' | 'HACKATHON' | 'BADGE';
  description: string;
  skills: string[];
  verified: boolean;
  certificateUrl?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  highlights: string[];
}
