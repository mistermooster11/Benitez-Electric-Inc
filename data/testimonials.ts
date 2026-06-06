export type Review = {
  name: string;
  rating: number;
  text: string;
  avatar: string;
};

// TODO: Replace these placeholders with real Google reviews from Benitez Electric's profile
// (4.9★ / 93 reviews on Birdeye). Pull real avatar URLs from actual Google reviewer profiles.
export const reviews: Review[] = [
  {
    name: "Carlos M.",
    rating: 5,
    text: "Benitez Electric did an outstanding job upgrading my electrical panel. They were professional, on time, and explained every step of the process. Highly recommend for any electrical work in Palm Beach County.",
    avatar: "/images/avatar-1.png",
  },
  {
    name: "Sandra R.",
    rating: 5,
    text: "Had them install an EV charger in my garage. The crew was fast, clean, and got everything permitted. They knew exactly what they were doing — zero issues with the inspection.",
    avatar: "/images/avatar-2.png",
  },
  {
    name: "James T.",
    rating: 5,
    text: "Called at 10pm for an electrical emergency and they were at my house within the hour. Fixed the problem quickly and explained what caused it. Very fair pricing for after-hours service.",
    avatar: "/images/avatar-3.png",
  },
  {
    name: "Maria L.",
    rating: 5,
    text: "Great experience from start to finish. They rewired my older home in Lake Worth Beach and handled all the permits. Code-compliant work, no surprises on the invoice.",
    avatar: "/images/avatar-4.png",
  },
  {
    name: "David P.",
    rating: 5,
    text: "Used Benitez Electric for a whole-home generator installation. The team was knowledgeable, professional, and completed the job ahead of schedule. Will absolutely call them again.",
    avatar: "/images/avatar-5.png",
  },
];
