import type { Product } from "@/types/content";

/**
 * Product catalog. Empty until real products exist: the homepage shows a
 * coming-soon state instead of placeholder products. Replace with a catalog
 * source (CMS, Stripe, etc.) when the storefront is built.
 */
export const products: Product[] = [];

export function getFeaturedProducts(limit = 3): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}
