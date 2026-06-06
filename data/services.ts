export type Service = {
  number: string;
  title: string;
  image: string;
  href: string;
  width: number;
  height: number;
};

export type SidebarService = {
  label: string;
  href: string;
};

export const sidebarServices: SidebarService[] = [
  { label: "Residential Rewiring",           href: "/residential-rewiring/" },
  { label: "Service Panel Upgrade",          href: "/service-panel-upgrade/" },
  { label: "EV Charger Installation",        href: "/ev-charger/" },
  { label: "Standby Generator Installation", href: "/standby-generators/" },
  { label: "Emergency Electrical Service",   href: "/emergency-electrical/" },
  { label: "Preventative Maintenance",       href: "/preventative-maintenance/" },
  { label: "Commercial & Industrial",        href: "/commercial-electrical/" },
];

export const services: Service[] = [
  {
    number: "01",
    title: "Service Panel Upgrade",
    image: "/images/service-1.png",
    href: "/service-panel-upgrade/",
    width: 535,
    height: 643,
  },
  {
    number: "02",
    title: "EV Charger Installation",
    image: "/images/service-2.png",
    href: "/ev-charger/",
    width: 535,
    height: 643,
  },
  {
    number: "03",
    title: "Residential Rewiring",
    image: "/images/service-3.webp",
    href: "/residential-rewiring/",
    width: 535,
    height: 643,
  },
  {
    number: "04",
    title: "Standby Generator Installation",
    image: "/images/service-4.webp",
    href: "/standby-generators/",
    width: 535,
    height: 643,
  },
];
