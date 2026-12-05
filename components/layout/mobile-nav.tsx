"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

interface MobileNavProps {
  items: NavItem[];
  cta: { label: string; href: string };
}

export function MobileNav({ items, cta }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const close = () => setIsOpen(false);
  const isActive = (href: string) =>
    !href.includes("#") &&
    (pathname === href || (href !== "/" && pathname.startsWith(href + "/")));

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-menu"
        className="p-2 -mr-2 text-foreground hover:text-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring rounded-sm"
      >
        {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
      </button>

      {isOpen && (
        <nav
          id="mobile-nav-menu"
          className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-sm z-40"
          aria-label="Mobile navigation"
        >
          <ul role="list" className="flex flex-col py-2">
            {items.map((item) => (
              <li key={item.href}>
                {item.comingSoon ? (
                  <span className="flex items-center gap-2 px-6 py-3 text-sm font-medium text-muted-foreground">
                    {item.label}
                    <span className="text-[10px] font-semibold uppercase tracking-wider border border-border rounded-sm px-1 py-px">
                      Coming soon
                    </span>
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "block px-6 py-3 text-sm font-medium border-l-2 transition-colors hover:text-navy hover:bg-mist",
                      isActive(item.href)
                        ? "text-navy border-studio-blue"
                        : "text-foreground border-transparent"
                    )}
                  >
                    {item.label}
                  </Link>
                )}
                {item.children && (
                  <ul role="list" className="bg-mist/50">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={close}
                          className={cn(
                            "block px-10 py-2.5 text-sm transition-colors hover:text-navy",
                            pathname === child.href
                              ? "text-navy font-medium"
                              : "text-muted-foreground"
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="px-6 py-4">
              <Link
                href={cta.href}
                onClick={close}
                className="block w-full text-center py-2.5 px-4 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {cta.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
