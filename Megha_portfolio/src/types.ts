export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: string;
  description: string;
  iconName: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  score: string;
  year?: string;
  highlights: string[];
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
