// Bu tipler scaffolder'ın ürettiği content.ts ile eşleşir.
// Studio monorepo'sundan bağımsızdır (şablon kendi başına deploy edilir).
// Shared paketteki Zod schema'larla paralel tutulur — elle senkronla.

export interface CtaButton { label: string; href: string; }

// ===========================================================================
// Core section'lar — content-architect üretir
// ===========================================================================

export interface HeroSection {
  type: 'hero';
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CtaButton;
  secondaryCta?: CtaButton;
}

export interface FeatureGridSection {
  type: 'feature-grid';
  eyebrow?: string;
  headline: string;
  description?: string;
  items: Array<{ icon: string; title: string; description: string }>;
}

export interface AboutSection {
  type: 'about';
  eyebrow?: string;
  headline: string;
  body: string[];
  stats?: Array<{ label: string; value: string }>;
}

export interface ServicesSection {
  type: 'services';
  eyebrow?: string;
  headline: string;
  description?: string;
  items: Array<{ title: string; description: string; bullets?: string[] }>;
}

export interface CtaSection {
  type: 'cta';
  headline: string;
  subheadline?: string;
  primaryCta: CtaButton;
}

export interface ContactSection {
  type: 'contact';
  headline: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: string;
  formEnabled: boolean;
}

export interface AppointmentSection {
  type: 'appointment';
  headline: string;
  subheadline?: string;
  note?: string;
  services?: string[];
}

// ===========================================================================
// Fill section'lar — placeholder setinden, scaffolder merge eder
// ===========================================================================

export interface TestimonialsSection {
  type: 'testimonials';
  headline: string;
  items: Array<{
    quote: string;
    author: string;
    role: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface FaqSection {
  type: 'faq';
  headline: string;
  items: Array<{
    question: string;
    answer: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface StatsSection {
  type: 'stats';
  eyebrow?: string;
  headline: string;
  description?: string;
  items: Array<{
    label: string;
    value: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface TeamSection {
  type: 'team';
  headline: string;
  description?: string;
  items: Array<{
    name: string;
    role: string;
    bio?: string;
    avatarHint?: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface ProjectsSection {
  type: 'projects';
  headline: string;
  description?: string;
  items: Array<{
    title: string;
    description: string;
    tags?: string[];
    year?: string;
    href?: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface ProductsSection {
  type: 'products';
  headline: string;
  description?: string;
  items: Array<{
    title: string;
    description: string;
    price?: string;
    duration?: string;
    _isPlaceholder?: boolean;
  }>;
}

export interface BlogSection {
  type: 'blog';
  headline: string;
  description?: string;
  items: Array<{
    title: string;
    summary: string;
    date?: string;
    category?: string;
    href?: string;
    _isPlaceholder?: boolean;
  }>;
}

// ===========================================================================
// Section union + Page + ContentPlan
// ===========================================================================

export type Section =
  | HeroSection
  | FeatureGridSection
  | AboutSection
  | ServicesSection
  | CtaSection
  | ContactSection
  | AppointmentSection
  | TestimonialsSection
  | FaqSection
  | StatsSection
  | TeamSection
  | ProjectsSection
  | ProductsSection
  | BlogSection;

export interface Page {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  sections: Section[];
}

export interface SiteMeta {
  companyName: string;
  tagline: string;
  description: string;
  language: 'tr' | 'en';
  navigation: Array<{ label: string; href: string }>;
  footer: {
    about: string;
    columns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
    copyright: string;
    social?: Array<{ platform: string; url: string }>;
  };
}

export interface ContentPlan {
  meta: SiteMeta;
  pages: Page[];
}
