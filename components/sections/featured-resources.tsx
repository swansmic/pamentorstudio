import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import type { Product } from "@/types/content";

interface FeaturedResourcesProps {
  products: Product[];
  id?: string;
}

/**
 * Featured products grid. With no products it shows a coming-soon state
 * rather than placeholder items, so nothing unreleased looks purchasable.
 */
export function FeaturedResources({ products, id = "resources" }: FeaturedResourcesProps) {
  return (
    <section id={id} className="py-20 md:py-28 border-b border-border scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Featured Resources
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight max-w-xl mb-4">
            Designed for the way you learn.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Practical, self-paced educational resources that complement your
            PA education.
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-border rounded bg-card p-10 md:p-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              Coming soon
            </p>
            <p className="font-heading text-2xl text-foreground mb-4">
              Our first resources are in development.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8">
              Join the Studio to be among the first to hear when new
              educational resources are released for your stage of PA
              education.
            </p>
            <Link
              href="#newsletter"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
            >
              Join the Studio
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
