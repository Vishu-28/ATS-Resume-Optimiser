
import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  fullName: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  phone: '(555) 012-3456',
  location: 'San Francisco, CA',
  summary: 'Detail-oriented Software Engineer with 5+ years of experience building scalable web applications. Expert in React, Node.js, and Cloud Infrastructure.',
  experience: [
    {
      id: '1',
      company: 'TechFlow Solutions',
      role: 'Senior Frontend Engineer',
      period: '2020 - Present',
      description: 'Led development of core SaaS platform. Optimized performance by 40% and mentored junior developers.'
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'B.S. in Computer Science',
      period: '2014 - 2018'
    }
  ],
  projects: [
    {
      id: 'p1',
      name: 'E-commerce Engine',
      description: 'Built a high-performance checkout system using Go and Redis.'
    }
  ],
  certifications: [
    {
      id: 'c1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      year: '2022'
    }
  ],
  achievements: [
    {
      id: 'a1',
      title: 'Top Performer 2023',
      description: 'Recognized for delivering project Alpha three weeks ahead of schedule.'
    }
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'Tailwind CSS', 'SQL'],
  hiddenSections: []
};
