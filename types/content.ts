export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  author: string;
  readingTime?: string;
  featured?: boolean;
}

export interface BlogPostWithContent extends BlogPost {
  content: string;
}

export interface NavItem {
  /** Planned page that is not built yet: shown as a labeled, non-link item. */
  comingSoon?: boolean;
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServicePathway {
  slug: string;
  name: string;
  duration: string;
  investment: string;
  tagline: string;
  description: string;
  href: string;
  cadence: string[];
}

export interface LearningPathway {
  slug: string;
  name: string;
  audience: string;
  description: string;
  topics: string;
  href: string;
}

export type ProductAvailability = "available" | "coming-soon";

export interface Product {
  slug: string;
  title: string;
  /** Educational collection, e.g. a learning pathway name such as "Ready". */
  collection: string;
  /** e.g. "PDF workbook", "Video course", "Flashcard deck". */
  format: string;
  description: string;
  /** Price in USD. Only displayed when the product is available. */
  price?: number;
  availability: ProductAvailability;
  cover?: { src: string; alt: string };
  /** Product page link. Only rendered when the product is available. */
  href?: string;
  featured?: boolean;
}
