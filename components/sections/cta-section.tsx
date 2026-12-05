import Link from "next/link";
import { cn } from "@/lib/utils";

interface CtaSectionProps {
  heading: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** "brand" is a Midnight Teal band with light text, for high-emphasis CTAs. */
  variant?: "default" | "muted" | "brand";
  className?: string;
}

export function CtaSection({
  heading,
  body,
  ctaLabel = "Stay Updated",
  ctaHref = "/updates",
  secondaryLabel,
  secondaryHref,
  variant = "default",
  className,
}: CtaSectionProps) {
  const isBrand = variant === "brand";

  return (
    <section
      className={cn(
        "py-20 md:py-28",
        variant === "muted" && "bg-muted",
        variant === "default" && "bg-background",
        isBrand && "bg-primary",
        className
      )}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        {isBrand && (
          <div aria-hidden className="mx-auto mb-8 h-px w-16 bg-powder" />
        )}
        <h2
          className={cn(
            "font-heading text-3xl md:text-4xl font-semibold leading-tight mb-6",
            isBrand ? "text-primary-foreground" : "text-foreground"
          )}
        >
          {heading}
        </h2>
        <p
          className={cn(
            "text-lg leading-relaxed mb-10",
            isBrand ? "text-primary-foreground/80" : "text-muted-foreground"
          )}
        >
          {body}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={ctaHref}
            className={cn(
              "inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring",
              isBrand
                ? "bg-primary-foreground text-primary hover:bg-mist focus-visible:outline-offset-2"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {ctaLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className={cn(
                "text-sm underline-offset-4 hover:underline transition-colors",
                isBrand
                  ? "text-powder hover:text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
