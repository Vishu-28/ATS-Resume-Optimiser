
export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  skills: string[];
  hiddenSections: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export interface OptimizationResult {
  atsScore: number;
  overallFeedback: string;
  edits: EditSuggestion[];
  keywordGaps: string[];
}

export interface EditSuggestion {
  section: string;
  original: string;
  suggestion: string;
  reason: string;
}

export type ResumeTemplate = 'modern' | 'executive' | 'minimal';
