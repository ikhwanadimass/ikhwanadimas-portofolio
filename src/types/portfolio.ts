
export interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  role?: string;
  supportBy?: string[];
  category: 'web' | 'design' | 'video';
  link?: string;
}

export interface Experience {
  id: string;
  role: string;
  roleEn: string;
  company: string;
  companyEn: string;
  period: string;
  summary: string;
  summaryEn: string;
  details?: string[];
  detailsEn?: string[];
  blogLink: string;
}

export interface Education {
  institution: string;
  degree: string;
  degreeEn: string;
  period: string;
  logo: string;
  stats?: {
    label: string;
    value: string;
  };
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'design' | 'software';
}

export interface Blog {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  image: string;
  content: string;
}

export interface Language {
  name: string;
  level: string;
}
