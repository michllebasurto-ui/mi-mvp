// ==========================================
// TIPOS GLOBALES
// ==========================================

export interface HeroData {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  image?: string;
}

export interface FeatureItem {
  title?: string;
  description?: string;
  icon?: string;
}

export interface TestimonialItem {
  quote?: string;
  author?: string;
  role?: string;
}

export interface FooterLink {
  label?: string;
  url?: string;
}

export interface FooterData {
  text?: string;
  links?: FooterLink[];
}

export interface LandingPageData {
  hero?: HeroData;
  features?: FeatureItem[];
  gallery?: string[];
  testimonials?: TestimonialItem[];
  footer?: FooterData;
}

export interface TemplateProps {
  data: LandingPageData;
}

export type ViewportSize = "desktop" | "tablet" | "mobile";

export interface ViewportConfig {
  id: ViewportSize;
  label: string;
  icon: string;
  width: string;
  maxWidth: number;
}

export type EditorSection =
  | "hero"
  | "features"
  | "gallery"
  | "testimonials"
  | "footer";