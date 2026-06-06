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
  title: "Standby Generator Installation Lake Worth Beach — Benitez Electric Inc",
  description:
    "Whole-home standby generator installation in Palm Beach County. Transfer switch, permit, and inspection included. Benitez Electric Inc — call (786) 721-4030.",
};

export default function StandbyGeneratorsPage() {
  return (
    <>
      <PageHeroSection
        title="Standby Generator Installation"
        subtitle="Whole-home and commercial standby generator systems throughout Palm Beach County — automatic transfer switches, permits, and inspections included."
        bgImage="/images/service-4.webp"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Standby Generator Installation" },
        ]}
      />
      <ServiceDetailSection
        activeService="Standby Generator Installation"
        sidebarImage="/images/service-4.webp"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Standby Generator Systems for Palm Beach County"
        intro={[
          "South Florida's storm season makes standby power less of a luxury and more of a necessity. Benitez Electric installs whole-home and commercial standby generator systems — connected to your natural gas or propane line, equipped with an automatic transfer switch, and ready to kick in the moment utility power fails.",
          "We handle the full installation from site assessment and load calculation through final permit inspection. Our team coordinates with your gas utility and pulls all required electrical permits.",
        ]}
        whatWeDo={[
          "Whole-home and partial-load standby generator installation",
          "Automatic transfer switch (ATS) installation and wiring",
          "Load calculation to right-size the generator for your property",
          "Natural gas and propane connection coordination",
          "Full permit and final inspection — utility and county",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "Full permit and inspection handling included",
          "Load calculation included — no guesswork on generator sizing",
          "Available 24/7 for storm season emergency installs",
          "Residential and commercial generator systems",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
