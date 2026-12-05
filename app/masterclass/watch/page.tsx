import type { Metadata } from "next";
import Link from "next/link";
import { WatchPageEvents, InAppBrowserBanner } from "./watch-client";

export const metadata: Metadata = {
  title: "Watch the Masterclass | PA Mentor Studio",
  description:
    "What Admissions Committees Really Look For: insights from reviewing 3,000+ PA school applications.",
  robots: { index: false, follow: false },
};

export default function MasterclassWatchPage() {
  return (
    <>
      <WatchPageEvents />

      {/* ─── VIDEO ─── */}
      <section className="py-20 md:py-28 border-b border-border">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Free Masterclass
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-4">
            What Admissions Committees Really Look For
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            Insights From Reviewing 3,000+ PA School Applications
          </p>

          <InAppBrowserBanner />

          <div className="aspect-video w-full rounded border border-border bg-black overflow-hidden">
            <video
              className="w-full h-full"
              controls
              preload="metadata"
              title="What Admissions Committees Really Look For"
            >
              <source src="/PA Admissions Training Slide Deck 2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <p className="text-sm text-muted-foreground mt-6 text-center">
            Presented by Dr. Michelle Strange, DMSc, PA-C, RDCS (AE)(PE)
            &middot; PA Educator &middot; Admissions Chair
          </p>
        </div>
      </section>

      {/* ─── NEXT STEP CTA ─── */}
      <section className="py-20 md:py-28 bg-muted/40">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-5">
            Ready for More
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-4">
            Stay connected.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto">
            Receive practical learning strategies, clinical insights, and
            updates on new educational resources from PA Mentor Studio.
          </p>
          <Link
            href="/updates"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-primary/90 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
          >
            Stay Updated
          </Link>
        </div>
      </section>
    </>
  );
}
