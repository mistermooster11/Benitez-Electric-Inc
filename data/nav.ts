export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services-page",
    children: [
      { label: "Residential Rewiring", href: "/residential-rewiring" },
      { label: "Service Panel Upgrade", href: "/service-panel-upgrade" },
      { label: "EV Charger Installation", href: "/ev-charger" },
      { label: "Standby Generator Installation", href: "/standby-generators" },
      { label: "Emergency Electrical Service", href: "/emergency-electrical" },
      { label: "Preventative Maintenance", href: "/preventative-maintenance" },
      { label: "Commercial & Industrial", href: "/commercial-electrical" },
    ],
  },
  { label: "About", href: "/about-us" },
  { label: "Blog", href: "/blog-unclogme" },
  { label: "Contact", href: "/contact-us" },
];

/* ── Footer links ─────────────────────────────── */
export type FooterLink = { label: string; href: string };

export const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services-page" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog-unclogme" },
  { label: "Contact", href: "/contact-us" },
];

export const servicesLinks: FooterLink[] = [
  { label: "Residential Rewiring", href: "/residential-rewiring" },
  { label: "Service Panel Upgrade", href: "/service-panel-upgrade" },
  { label: "EV Charger Installation", href: "/ev-charger" },
  { label: "Standby Generator Installation", href: "/standby-generators" },
  { label: "Emergency Electrical Service", href: "/emergency-electrical" },
  { label: "Preventative Maintenance", href: "/preventative-maintenance" },
  { label: "Commercial & Industrial", href: "/commercial-electrical" },
];
