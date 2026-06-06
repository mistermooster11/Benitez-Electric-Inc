import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ServiceDetailSection from "@/components/custom/service-detail/ServiceDetailSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";
import AboutSection from "@/components/custom/about/AboutSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";

export const metadata: Metadata = {
  title: "24/7 Emergency Electrician Lake Worth Beach — Benitez Electric Inc",
  description:
    "24/7 emergency electrical service in Palm Beach County. Licensed master electrician available nights, weekends, and holidays at no extra charge. Call (786) 721-4030.",
};

export default function EmergencyElectricalPage() {
  return (
    <>
      <PageHeroSection
        title="Emergency Electrical Service"
        subtitle="24/7 emergency electrician serving all of Palm Beach County — licensed, available now, and never an extra charge for after-hours calls."
        bgImage="/images/masthead-emergency.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services-page/" },
          { label: "Emergency Electrical Service" },
        ]}
      />
      <ServiceDetailSection
        activeService="Emergency Electrical Service"
        sidebarImage="/images/service-1.png"
        sidebarImageWidth={535}
        sidebarImageHeight={643}
        heading="24/7 Emergency Electrical Service in Palm Beach County"
        intro={[
          "A tripped panel that won't reset, flickering lights with no clear cause, a burning smell from an outlet, a breaker that sparks — these aren't situations where you wait until morning. Benitez Electric is available around the clock for electrical emergencies throughout Palm Beach County, with no after-hours surcharge.",
          "When you call, you reach a licensed electrician — not an answering service. We'll diagnose the problem, explain what's wrong, and get it fixed safely.",
        ]}
        whatWeDo={[
          "Tripped panel diagnosis and restoration",
          "Outlet and switch failure — burning smell, sparks, dead circuits",
          "Breaker replacement and panel emergency repairs",
          "Wiring failures after storms or flooding",
          "Power restoration for partial outages",
        ]}
        whyChooseUs={[
          "Available 24/7 — nights, weekends, and holidays",
          "No extra charge for after-hours emergency calls",
          "Florida Licensed Master Electrician — License EC13013904",
          "Fast response across all of Palm Beach County",
          "4.9★ rated — trusted by homeowners and businesses",
        ]}
      />
      <CTAFormSection />
      <AboutSection />
      <TestimonialsSection />
    </>
  );
}
