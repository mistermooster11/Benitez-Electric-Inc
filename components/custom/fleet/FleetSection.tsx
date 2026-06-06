"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";

export default function FleetSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.from(".fleet-section__text", {
          x: -50, opacity: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        });
        gsap.from(".fleet-section__img", {
          scale: 0.92, opacity: 0, duration: 0.7, ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        });
      });
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="fleet-section" ref={sectionRef}>
      <div className="fleet-section__container">
        {/* LEFT — text */}
        <div className="fleet-section__text">
          <div className="fleet-section__eyebrow">Our Equipment</div>
          <h2 className="fleet-section__heading">
            Professional Tools for Every Electrical Job
          </h2>
          <p className="fleet-section__intro">
            Our service vehicles are fully stocked for residential, commercial, and industrial
            electrical work across Palm Beach County. From panel replacements and whole-home rewires
            to EV charger installs and generator hookups — we arrive with the right equipment to
            get the job done in a single visit.
          </p>
        </div>

        {/* RIGHT — 3 images stacked */}
        <div className="fleet-section__images">
          {/* TODO: Replace with Benitez Electric vehicle/equipment photos */}
          <Image
            src="/images/equipment-1.jpg"
            alt="Benitez Electric service vehicle"
            width={1024}
            height={909}
            className="fleet-section__img"
          />
          <Image
            src="/images/equipment-2.jpg"
            alt="Benitez Electric electrical equipment"
            width={1024}
            height={683}
            className="fleet-section__img"
          />
          <Image
            src="/images/equipment-3.jpg"
            alt="Benitez Electric job site"
            width={1024}
            height={541}
            className="fleet-section__img"
          />
        </div>
      </div>
    </section>
  );
}
