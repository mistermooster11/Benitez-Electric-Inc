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
  title: "Commercial & Industrial Electrical Lake Worth Beach — Benitez Electric Inc",
  description:
    "Licensed commercial and industrial electrical services in Palm Beach County. Panel upgrades, wiring, code compliance, and 24/7 support. Call (786) 721-4030.",
};

export default function CommercialElectricalPage() {
  return (
    <>
      <PageHeroSection
        title="Commercial & Industrial Electrical"
        subtitle="Full-service commercial and industrial electrical contracting throughout Palm Beach County — from new tenant buildouts to panel replacements and code compliance work."
        bgImage="/images/masthead-commercial.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Commercial & Industrial" },
        ]}
      />
      <ServiceDetailSection
        activeService="Commercial & Industrial"
        sidebarImage="/images/service-4.webp"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Commercial & Industrial Electrical Services"
        intro={[
          "Benitez Electric serves commercial and industrial clients across Palm Beach County with the same licensed, permit-ready approach we bring to residential work. From retail buildouts and office wiring to industrial panel upgrades and three-phase electrical systems, our team handles jobs of all sizes.",
          "We understand that downtime costs money. Our commercial clients get priority scheduling, clear timelines, and a licensed master electrician overseeing every project from estimate to final inspection.",
        ]}
        whatWeDo={[
          "Commercial panel upgrades and service entrance work",
          "Tenant improvement and new construction wiring",
          "Three-phase electrical systems for industrial facilities",
          "Lighting retrofits and energy efficiency upgrades",
          "Code compliance work and electrical inspections",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "Commercial and industrial experience across Palm Beach County",
          "All permits, inspections, and utility coordination handled",
          "Priority scheduling and clear project timelines",
          "24/7 emergency support for commercial clients",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
