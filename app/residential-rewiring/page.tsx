import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import PricingSection from "@/components/custom/pricing/PricingSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "Residential Rewiring Lake Worth Beach — Benitez Electric Inc",
  description:
    "Safe, code-compliant residential rewiring throughout Palm Beach County. Licensed master electrician, permit-ready work, inspections passed first time. Call (786) 721-4030.",
};

export default function ResidentialRewiringPage() {
  return (
    <>
      <PageHeroSection
        title="Residential Rewiring"
        subtitle="Safe, code-compliant whole-home and partial rewiring for homes across Palm Beach County — licensed, insured, and permit-ready."
        bgImage="/images/service-3.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Residential Rewiring" },
        ]}
      />
      <ServiceDetailSection
        activeService="Residential Rewiring"
        sidebarImage="/images/service-3.webp"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Residential Rewiring Services in Palm Beach County"
        intro={[
          "Older homes in Lake Worth Beach and Palm Beach County often run on aluminum wiring, knob-and-tube systems, or undersized circuits that can't safely support modern appliances. Benitez Electric performs full and partial rewiring using modern copper conductors — bringing your home up to code and your insurance underwriter up to speed.",
          "We pull every required permit, handle all inspections, and work cleanly through your walls with minimal disruption. Every rewire is finished with a licensed master electrician on-site from start to final sign-off.",
        ]}
        whatWeDo={[
          "Whole-home and partial rewiring using copper conductors",
          "Knob-and-tube and aluminum wiring replacement",
          "Circuit additions for new appliances or room additions",
          "Panel upgrades paired with rewiring when capacity is needed",
          "All permits pulled and inspections scheduled",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "Fully insured with permit-ready work on every job",
          "12+ years of hands-on residential electrical experience",
          "Transparent pricing — written estimate before work begins",
          "Palm Beach County based — Lake Worth Beach locals",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
