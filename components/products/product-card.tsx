import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/content";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function ProductCard({ product }: { product: Product }) {
  const isAvailable = product.availability === "available" && !!product.href;

  const body = (
    <>
      <div className="relative aspect-[4/5] bg-muted border-b border-border overflow-hidden">
        {product.cover ? (
          <Image
            src={product.cover.src}
            alt={product.cover.alt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            aria-hidden
          >
            <span className="font-heading text-2xl text-muted-foreground">
              {product.collection}
            </span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
          {product.collection} · {product.format}
        </p>
        <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between">
          {isAvailable ? (
            <>
              <span className="text-sm font-medium text-foreground">
                {product.price !== undefined
                  ? priceFormatter.format(product.price)
                  : ""}
              </span>
              <span className="text-sm text-primary">View resource →</span>
            </>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground border border-border rounded-sm px-2 py-1">
              Coming soon
            </span>
          )}
        </div>
      </div>
    </>
  );

  const cardClass =
    "group flex flex-col border border-border rounded bg-card overflow-hidden";

  if (isAvailable) {
    return (
      <Link
        href={product.href!}
        className={`${cardClass} hover:border-primary/40 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring`}
      >
        {body}
      </Link>
    );
  }

  return <div className={cardClass}>{body}</div>;
}
