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
  title: "Electrical Preventative Maintenance Lake Worth Beach — Benitez Electric Inc",
  description:
    "Preventative electrical maintenance plans for homes and businesses in Palm Beach County. Catch problems before they become emergencies. Call (786) 721-4030.",
};

export default function PreventativeMaintenancePage() {
  return (
    <>
      <PageHeroSection
        title="Preventative Maintenance"
        subtitle="Scheduled electrical maintenance plans for homes and businesses across Palm Beach County — catch small problems before they become expensive emergencies."
        bgImage="/images/masthead-maintenance.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Preventative Maintenance" },
        ]}
      />
      <ServiceDetailSection
        activeService="Preventative Maintenance"
        sidebarImage="/images/service-2.png"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="Electrical Preventative Maintenance Plans"
        intro={[
          "Most electrical failures don't happen suddenly — they build over months of wear, loose connections, and undetected faults. Benitez Electric's preventative maintenance plans keep your home or business ahead of those problems with scheduled inspections, testing, and proactive repairs.",
          "Whether you own a single-family home or a commercial property, a consistent maintenance plan reduces the risk of outages, keeps you code-compliant, and extends the life of your electrical system.",
        ]}
        whatWeDo={[
          "Annual electrical safety inspection — panel, wiring, outlets, GFCI",
          "Breaker testing and torque check on all connections",
          "Smoke and CO detector testing and battery replacement",
          "GFCI and AFCI outlet testing and replacement",
          "Detailed inspection report after every visit",
        ]}
        whyChooseUs={[
          "Florida Licensed Master Electrician — License EC13013904",
          "Residential and commercial maintenance plans available",
          "Written inspection report after every service visit",
          "Priority scheduling for plan members during storm season",
          "24/7 emergency service included for plan holders",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
      <PricingSection />
    </>
  );
}
