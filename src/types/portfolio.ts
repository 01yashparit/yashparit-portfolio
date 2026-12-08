export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  positioning: string;
  introduction: string;
  aboutLead: string;
  aboutBody: string;
  socialLinks: SocialLink[];
}

export interface EducationRecord {
  qualification: string;
  institution: string;
  period: string;
}

export interface PortfolioImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectOutcome {
  value: string;
  label: string;
  detail?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  fullTitle?: string;
  category: string;
  description: string;
  visualLabel: string;
  technologies: string[];
  image?: PortfolioImage;
  outcomes?: ProjectOutcome[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ExperienceRecord {
  role: string;
  organization: string;
  period?: string;
  kind: "Internship" | "Leadership";
}

export interface AchievementRecord {
  title: string;
  organization: string;
  description: string;
}

export interface CertificateRecord {
  title: string;
  issuer: string;
  issueDate?: string;
  verificationUrl?: string;
  image?: PortfolioImage;
}
