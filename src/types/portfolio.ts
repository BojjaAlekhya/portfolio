export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools";

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Email" | "Phone";
  href: string;
  label: string;
}

export interface SkillItem {
  name: string;
  category: SkillCategory;
  context: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl?: string;
  status: string;
  architectureNotes: {
    problem: string;
    approach: string;
    impact: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Training" | "Academic" | "Work";
  location?: string;
  description: string[];
  skills: string[];
  credentialUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialUrl: string;
  description: string;
  tags: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    initials: string;
    role: string;
    tagline: string;
    careerObjective: string;
    aboutParagraphs: string[];
    location: string;
    availability: string;
    email: string;
    phone: string;
    resumeUrl: string;
    profileImage: string;
    profileImageAlt: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  socials: SocialLink[];
  softSkills: string[];
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
