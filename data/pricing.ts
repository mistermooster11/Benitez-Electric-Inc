export type PricingCard = {
  price: number;
  note: string;
  title: string;
  features: string[];
  description: string;
  highlight?: boolean;
};

// TODO: Confirm actual service pricing with Benitez Electric before launch.
// The prospect site does not advertise prices. These are representative placeholders only.
export const pricingCards: PricingCard[] = [
  {
    price: 199,
    note: "Free estimate. No hidden fees.",
    title: "Outlet & Switch Repair",
    features: [
      "Dead outlets diagnosed & replaced",
      "GFCI installation",
      "Switch replacement",
      "Circuit testing",
    ],
    description:
      "Quick, same-day repairs for outlets and switches throughout your home or business. Fully permitted where required.",
  },
  {
    price: 799,
    note: "Free estimate. Permit included.",
    title: "EV Charger Install",
    features: [
      "Level 2 (240V) NEMA 14-50 or hardwired",
      "Dedicated circuit run",
      "Panel capacity assessment",
      "Permit pulled & inspection passed",
    ],
    description:
      "Everything you need to charge at home — circuit, outlet, and final inspection. Price varies by panel distance.",
    highlight: true,
  },
  {
    price: 2500,
    note: "Free estimate. Financing available.",
    title: "Service Panel Upgrade",
    features: [
      "200-amp upgrade",
      "Full permit & inspection",
      "Main breaker replacement",
      "Surge protection option",
    ],
    description:
      "Older homes and growing power needs call for a 200-amp service panel. We handle the full installation — demo, installation, and final inspection sign-off.\n\nPrice varies by home size and panel location.",
  },
];
