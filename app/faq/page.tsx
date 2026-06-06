import type { Metadata } from "next";
import "@/styles/homepage.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import FAQSection from "@/components/custom/faq/FAQSection";
import CTAFormSection from "@/components/custom/cta/CTAFormSection";
import TestimonialsSection from "@/components/custom/testimonials/TestimonialsSection";

export const metadata: Metadata = {
  title: "FAQ — Benitez Electric Inc | Electrical Services Palm Beach County",
  description:
    "Answers to common questions about licensed electrical services in Palm Beach County — permits, panel upgrades, EV chargers, emergency service, and more.",
};

export default function FAQPage() {
  return (
    <>
      <PageHeroSection
        title="Frequently Asked Questions"
        subtitle="Common questions about our electrical services, licensing, permits, and service area in Palm Beach County."
        bgImage="/images/equipment-2.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />
      <FAQSection />
      <CTAFormSection />
      <TestimonialsSection />
    </>
  );
}
