export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  description: string;
}

export interface Program {
  slug: string;
  title: string;
  category: ProgramCategory;
  duration: string;
  schedule: string;
  lessons?: string;
  instructor?: string;
  level: string;
  summary: string;
  description: string;
  outcomes: string[];
  benefits: string[];
  applyUrl: string;
  featured?: boolean;
}

export type ProgramCategory =
  | "Development"
  | "Web"
  | "Design"
  | "Robotics"
  | "Quality"
  | "Foundations";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  isoDate: string;
  category: NewsCategory;
  url: string;
  featured?: boolean;
}

export type NewsCategory =
  | "Događaji"
  | "Zajednica"
  | "Inkubacija"
  | "Obrazovanje"
  | "Startup";

export interface TeamMember {
  name: string;
  role: string;
  group: "management" | "support";
}

export interface Partner {
  name: string;
  description: string;
  url?: string;
}

export interface Startup {
  name: string;
  description: string;
  url?: string;
  sector: string;
}

export interface IncubatorBenefit {
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
  icon: IconName;
}

export type IconName =
  | "rocket"
  | "code"
  | "users"
  | "lightbulb"
  | "graduation"
  | "network"
  | "shield"
  | "growth"
  | "balance"
  | "leaf"
  | "spark"
  | "handshake"
  | "mail"
  | "phone"
  | "pin"
  | "briefcase"
  | "chip"
  | "target"
  | "compass"
  | "layers"
  | "chart";
