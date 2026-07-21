/**
 * Global type definitions
 * Type system for landing page content
 * Enables strict typing and future internationalization
 */

// ============================================================================
// SEO Types
// ============================================================================

export interface SEOContent {
  title: string;
  description: string;
}

// ============================================================================
// Hero Section Types
// ============================================================================

export interface HeroContent {
  tag: string;
  title: string;
  subtitle: string;
  cta: {
    text: string;
    url: string;
  };
  card: {
    icon: string;
    title: string;
    description: string;
    badge: string;
  };
}

// ============================================================================
// Benefits Section Types
// ============================================================================

export interface Benefit {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface BenefitsContent {
  title: string;
  description: string;
  items: Benefit[];
}

// ============================================================================
// Registration Guide Types
// ============================================================================

export interface GuideStep {
  number: number;
  title: string;
  description: string;
}

export interface RegistrationGuideContent {
  title: string;
  description: string;
  steps: GuideStep[];
}

// ============================================================================
// Calculator Section Types
// ============================================================================

export interface CalculatorContent {
  tag: string;
  title: string;
  subtitle: string;
}

// ============================================================================
// Myths Section Types
// ============================================================================

export interface Myth {
  id: number;
  front: string;
  back: {
    label: string;
    text: string;
  };
}

export interface MythsContent {
  title: string;
  description: string;
  items: Myth[];
}

// ============================================================================
// Final CTA Types
// ============================================================================

export interface CTAContent {
  title: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  supportText: string;
}

// ============================================================================
// Footer Types
// ============================================================================

export interface FooterLink {
  text: string;
  url: string;
}

export interface FooterContent {
  text: string;
  copyright: string;
  links: FooterLink[];
}

// ============================================================================
// Main Landing Content Type
// ============================================================================

export interface LandingContent {
  seo: SEOContent;
  hero: HeroContent;
  benefits: BenefitsContent;
  myths: MythsContent;
  registrationGuide: RegistrationGuideContent;
  calculator: CalculatorContent;
  finalCTA: CTAContent;
  footer: FooterContent;
}
