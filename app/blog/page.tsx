import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import BlogSection from "@/components/custom/blog/BlogSection";
import NeedServicesSection from "@/components/custom/need-services/NeedServicesSection";

export const metadata: Metadata = {
  title: "Blog — Benitez Electric Inc | Electrical Tips for Palm Beach County",
  description:
    "Electrical tips, homeowner guides, and industry insights from Benitez Electric Inc — your licensed electrician in Lake Worth Beach and Palm Beach County.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeroSection
        title="Blog"
        subtitle="Electrical tips, homeowner guides, and industry insights from the Benitez Electric team."
        bgImage="/images/equipment-3.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />
      <BlogSection />
      <NeedServicesSection />
    </>
  );
}
