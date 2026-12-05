import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { headerCta, navItems } from "@/data/navigation";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";

const navLinkClass =
  "text-sm text-muted-foreground hover:text-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring rounded-sm";

// Active page: Academic Navy plus an underline, so state is not shown by color alone.
const activeNavClass =
  "text-navy font-medium underline decoration-studio-blue decoration-2 underline-offset-[6px]";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between relative">
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring rounded-sm"
          aria-label="PA Mentor Studio: go to homepage"
        >
          <Image
            src="/images/logo-icon.png"
            alt=""
            width={34}
            height={32}
            className="h-8 w-auto"
            priority
          />
          <span className="font-heading text-lg font-semibold">
            PA Mentor Studio
          </span>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            if (item.comingSoon) {
              return (
                <span
                  key={item.href}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground/70 cursor-default"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="text-[10px] font-semibold uppercase tracking-wider border border-border rounded-sm px-1 py-px"
                  >
                    Soon
                  </span>
                  <span className="sr-only">(coming soon)</span>
                </span>
              );
            }

            if (item.children) {
              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`${navLinkClass} inline-flex items-center gap-1`}
                  >
                    {item.label}
                    <ChevronDown size={14} aria-hidden />
                  </Link>
                  <div className="absolute left-0 top-full pt-3 min-w-44 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity">
                    <ul
                      role="list"
                      className="bg-background border border-border rounded shadow-sm py-2"
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block px-4 py-2 text-sm text-muted-foreground hover:text-navy hover:bg-mist transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.href}
                href={item.href}
                className={navLinkClass}
                activeClassName={activeNavClass}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            href={headerCta.href}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded hover:bg-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
          >
            {headerCta.label}
          </Link>
        </div>

        <MobileNav items={navItems} cta={headerCta} />
      </div>
    </header>
  );
}
