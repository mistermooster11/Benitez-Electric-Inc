export type Benefit = {
  num: string;
  title: string;
  text: string;
};

// This page is not used for Benitez Electric — /become-an-unclogger redirects to /contact-us.
export const benefits: Benefit[] = [
  {
    num: "01",
    title: "Join Our Team",
    text: "We're always looking for licensed electricians who take quality seriously. Reach out to learn about opportunities.",
  },
  {
    num: "02",
    title: "Competitive Pay",
    text: "Earn competitive compensation working with a licensed team on residential and commercial electrical projects.",
  },
  {
    num: "03",
    title: "Palm Beach County Work",
    text: "Local jobs, consistent work volume, and a company that's growing fast across Palm Beach County.",
  },
  {
    num: "04",
    title: "Grow With Us",
    text: "Benitez Electric is expanding. Get in early and grow with a company committed to quality and reliability.",
  },
];
