import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/data/navigation";
import type { NavItem } from "@/types/content";

function FooterLinkList({ heading, links }: { heading: string; links: NavItem[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        {heading}
      </p>
      <ul role="list" className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            {link.comingSoon ? (
              <span className="text-sm text-muted-foreground/70">
                {link.label}{" "}
                <span className="text-xs">(coming soon)</span>
              </span>
            ) : (
              <Link
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-muted border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image
                src="/images/logo-icon.png"
                alt=""
                width={28}
                height={26}
                className="h-6 w-auto"
              />
              <p className="font-heading text-base font-semibold text-foreground">
                PA Mentor Studio
              </p>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Thoughtfully designed educational resources for every stage of
              your PA education. Learn with purpose. Practice with confidence.
            </p>
          </div>

          <FooterLinkList heading="Learning Pathways" links={footerLinks.pathways} />
          <FooterLinkList heading="Resources" links={footerLinks.resources} />
          <FooterLinkList heading="Legal" links={footerLinks.legal} />
        </div>

        <div className="border-t border-border pt-8 space-y-3">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-3xl">
            PA Mentor Studio provides supplemental educational resources for
            physician assistant students and new PAs. Our resources are
            intended to complement, not replace, the curriculum, instruction,
            and policies of your PA program, and they do not constitute
            medical advice or guarantee any academic, examination, or
            professional outcome. In clinical settings, always follow your
            program, your preceptors, and current clinical standards. PA
            Mentor Studio is independent and is not affiliated with, endorsed
            by, or sponsored by any university or PA program.{" "}
            <Link
              href="/disclaimer"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Full disclaimer
            </Link>
            .
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} PA Mentor Studio. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
