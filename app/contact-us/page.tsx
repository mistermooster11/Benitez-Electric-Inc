import type { Metadata } from "next";
import "@/styles/homepage.css";
import "@/styles/inner-pages.css";
import PageHeroSection from "@/components/custom/page-hero/PageHeroSection";
import ContactSection from "@/components/custom/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us — Free Estimate | Benitez Electric Inc",
  description:
    "Contact Benitez Electric Inc for a free estimate on electrical services in Palm Beach County. Available 24/7 — call or fill out our quick quote form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeroSection
        title="Contact Us"
        subtitle="Available 24/7 — no extra charge for emergency calls. Fill out the form or call us directly at (786) 721-4030."
        bgImage="/images/masthead-contact.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <ContactSection />
      <div className="contact-map">
        {/* TODO: Verify this Maps embed resolves correctly for 620 S N St, Lake Worth Beach, FL 33460 */}
        <iframe
          title="Benitez Electric Inc Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.3!2d-80.0558!3d26.6177!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s620+S+N+St%2C+Lake+Worth+Beach%2C+FL+33460!5e0!3m2!1sen!2sus!4v1"
          width="100%"
          height="450"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
