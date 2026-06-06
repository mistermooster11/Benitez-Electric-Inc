export type BlogPost = {
  slug: string;
  image: string;
  date: string;
  monthYear: string;
  category: string;
  categoryHref: string;
  title: string;
  excerpt: string;
};

// TODO: Replace all placeholder blog posts with real published content before launch.
export const blogPosts: BlogPost[] = [
  {
    slug: "/2026/06/01/do-i-need-a-200-amp-panel-upgrade/",
    image: "/images/blog-elec-1.jpg",
    date: "01",
    monthYear: "Jun '26",
    category: "Electrical Tips",
    categoryHref: "/category/electrical-tips/",
    title: "Do I Need a 200-Amp Panel Upgrade? A Palm Beach County Homeowner's Guide",
    excerpt:
      "Breakers tripping, lights flickering, or can't add a new circuit? Here's how to know when your electrical panel has hit its limit — and what a 200-amp upgrade actually involves.",
  },
  {
    slug: "/2026/05/15/level-1-vs-level-2-ev-charger/",
    image: "/images/blog-elec-2.jpg",
    date: "15",
    monthYear: "May '26",
    category: "EV Charging",
    categoryHref: "/category/ev-charging/",
    title: "Level 1 vs Level 2 EV Chargers: Which One Do You Actually Need?",
    excerpt:
      "Most EV owners undercharge overnight with a standard outlet. A Level 2 charger changes that — here's the real difference and what installation looks like in a South Florida home.",
  },
  {
    slug: "/2026/04/20/5-signs-outdated-wiring/",
    image: "/images/equipment-3.jpg",
    date: "20",
    monthYear: "Apr '26",
    category: "Home Safety",
    categoryHref: "/category/home-safety/",
    title: "5 Signs Your Home Has Outdated Wiring (And What to Do About It)",
    excerpt:
      "Older homes in Lake Worth Beach and Palm Beach County often hide aluminum wiring, undersized circuits, and missing grounding. Here's what to look for before it becomes a problem.",
  },
];
