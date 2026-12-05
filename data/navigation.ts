import type { NavItem } from "@/types/content";
import { learningPathways } from "@/data/pathways";

const pathwayLinks: NavItem[] = learningPathways.map((p) => ({
  label: p.name,
  href: p.href,
}));

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop Resources", href: "/shop", comingSoon: true },
  {
    label: "Learning Pathways",
    href: "/#pathways",
    children: pathwayLinks,
  },
  { label: "Free Resources", href: "/free-resources", comingSoon: true },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const headerCta = { label: "Stay Updated", href: "/updates" };

export const footerLinks = {
  pathways: pathwayLinks,
  resources: [
    { label: "Shop Resources", href: "/shop", comingSoon: true },
    { label: "Free Resources", href: "/free-resources", comingSoon: true },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Stay Updated", href: "/updates" },
  ] satisfies NavItem[],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Disclaimer", href: "/disclaimer" },
  ] satisfies NavItem[],
};
