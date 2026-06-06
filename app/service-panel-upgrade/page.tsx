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
  title: "Service Panel Upgrade Lake Worth Beach — Benitez Electric Inc",
  description:
    "200-amp electrical panel upgrades in Palm Beach County. Licensed, permitted, and inspection-approved. Benitez Electric Inc — call (786) 721-4030 for a free estimate.",
};

export default function ServicePanelUpgradePage() {
  return (
    <>
      <PageHeroSection
        title="Service Panel Upgrade"
        subtitle="200-amp panel upgrades for homes and businesses across Palm Beach County — fully permitted, licensed, and inspection-approved."
        bgImage="/images/service-1.png"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Service Panel Upgrade" },
        ]}
      />
      <ServiceDetailSection
        activeService="Service Panel Upgrade"
        sidebarImage="/images/service-1.png"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Electrical Panel Upgrade Services"
        intro={[
          "Older homes with 60- or 100-amp panels often can't support modern appliances, EV chargers, or the additional circuits a growing household demands. Benitez Electric upgrades residential and commercial service panels to 200-amp capacity — safely, with full permits and final inspection sign-off included.",
          "We assess your existing service before recommending an upgrade, handle all paperwork with the utility and building department, and complete the job in a single visit for most residential properties.",
        ]}
        whatWeDo={[
          "200-amp main panel replacement and upgrade",
          "Main breaker replacement and bus bar assessment",
          "Surge protection installation",
          "Utility coordination and permit processing",
          "Final inspection scheduled and passed",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "All permits pulled and inspections passed first time",
          "Free written estimate before any work begins",
          "Most residential panel upgrades completed same day",
          "Available 24/7 — emergency panel issues handled fast",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
