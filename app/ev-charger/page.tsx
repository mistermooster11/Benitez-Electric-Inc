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
  title: "EV Charger Installation Lake Worth Beach — Benitez Electric Inc",
  description:
    "Level 2 EV charger installation in Palm Beach County. Dedicated 240V circuit, permit pulled, inspection passed. Benitez Electric Inc — call (786) 721-4030.",
};

export default function EvChargerPage() {
  return (
    <>
      <PageHeroSection
        title="EV Charger Installation"
        subtitle="Level 2 home EV charger installations throughout Palm Beach County — dedicated 240V circuit, permit included, inspections passed."
        bgImage="/images/masthead-ev.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "EV Charger Installation" },
        ]}
      />
      <ServiceDetailSection
        activeService="EV Charger Installation"
        sidebarImage="/images/service-2.png"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Home EV Charger Installation"
        intro={[
          "A Level 2 EV charger requires a dedicated 240V circuit — the same type that powers a dryer or range. Benitez Electric assesses your panel capacity, runs the circuit, installs your NEMA 14-50 outlet or hardwired charger, and handles the permit from start to final inspection.",
          "Most installations are completed in a single visit. We work with all major EV charger brands and can advise on the right unit for your vehicle and garage setup.",
        ]}
        whatWeDo={[
          "Level 2 (240V) NEMA 14-50 outlet or hardwired charger install",
          "Dedicated circuit run from panel to garage",
          "Panel capacity assessment — upgrade recommended if needed",
          "Permit pulled and final inspection scheduled",
          "Compatible with Tesla, Ford, GM, Rivian, BMW, and all major EVs",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "Every installation is permitted and inspection-approved",
          "Panel assessment included — no surprise capacity issues",
          "Most installs done same day",
          "Free estimate — no obligation",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
