# Benitez Electric Inc — Content Brief
**QuickFlip Sites | Build Log**
Date: 2026-06-06
Prospect: https://benitezelectricfl.com/
Template: Unclog-Template
Reference build: Clients/JPVolt-Electric (same template, same trade, same region)

---

## Source Material Summary

- **Business Name**: Benitez Electric Inc.
- **License**: EC13013904 (Florida Electrical Contractor)
- **Primary Phone**: 786-721-4030
- **Address**: 620 S N St, Lake Worth Beach, FL 33460
- **Service Area**: Palm Beach County (Lake Worth Beach, West Palm Beach, Boynton Beach, Delray Beach, Boca Raton, Palm Beach)
- **Open**: 24/7
- **Founded**: July 29, 2022
- **Experience**: 12+ years industry experience
- **Type**: Family-owned Master Electrician
- **Rating**: 4.9★ / 93 reviews (Birdeye) — individual review text not extractable at build time
- **Social**: Not found — all social links flagged as TODO
- **Email**: Not found on site — flagged as TODO

**Source site notes**: The prospect site is a GoDaddy Website Builder single-page site. Most sub-pages (about, services, contact, gallery) return 404. All usable content was extracted from the homepage only. No gallery images were extractable.

---

## Service Inventory

1. Residential Rewiring
2. Service Panel Upgrades
3. EV Charger Installations
4. Standby Generator Systems
5. 24/7 Emergency Electrical Service
6. Preventative Maintenance Plans
7. Commercial Electrical Services
8. Industrial Electrical Services

---

## Services Consolidated

**Commercial & Industrial → `/commercial-electrical`**
The source site listed "commercial and industrial" together in a single sentence ("residential rewiring, commercial, and industrial needs") without differentiating the two as separate service categories. They share the same client type, permitting process, and service approach at this business scale. Consolidated into a single "Commercial & Industrial Electrical" page.

All other 7 services kept as separate pages.

---

## Pages Built & Content Decisions

### Homepage (`app/page.tsx`)
- No sections removed. Template structure preserved.
- Hero: New headline/description written for Lake Worth Beach / Palm Beach County electrician.
- Video: Placeholder TODOs — no client video available.

### Hero (`HeroSection.tsx`)
- Headline: "Licensed Electricians in Lake Worth Beach — Panels, Wiring & More"
- Subhead: Written from extracted service list and service area
- CTA: "Free Estimate" (matching their site's offer)

### About Page (`AboutSection.tsx`)
- Heading: Rewritten for Palm Beach County electrician positioning
- Body: 2 paragraphs — drawn from homepage about section + trade library
- Years: 12+ (sourced from site: "over 12 years of industry experience")

### Service Detail Pages (×7)
All 7 created as new routes replacing the 5 original template drain/grease pages.
- `/residential-rewiring`
- `/service-panel-upgrade`
- `/ev-charger`
- `/standby-generators`
- `/emergency-electrical`
- `/preventative-maintenance`
- `/commercial-electrical`

### FAQ (`data/faq.ts`)
6 FAQs written — electrician-specific, Palm Beach County-specific. Generated from trade content library + prospect data (license number, 24/7 availability, service area).

### Pricing (`data/pricing.ts`)
3 placeholder pricing cards (outlet/switch repair, EV charger install, panel upgrade). Flagged TODO — confirm actual pricing with Benitez Electric before launch.

### Blog (`data/blog.ts`)
3 placeholder blog posts. All flagged TODO.

### Testimonials (`data/testimonials.ts`)
5 placeholder reviews — no individual review text was extractable from their Birdeye/Google profile. TODO: Pull real reviews before launch. Rating (4.9★ / 93 reviews) confirmed via Birdeye.

### `/become-an-unclogger`
Redirects to `/contact-us` via Next.js `redirect()`. Not used as a careers page.

---

## Navigation Changes

**From template**: 5-item nav with dropdowns (About w/ FAQ/About, Services w/ 4 drain items, Contact w/ become-an-unclogger)
**Changed to**: 5-item nav — Home | Services (7 children) | About | Blog | Contact
- Removed "Become an Unclogger" from nav
- FAQ moved to footer Quick Links only
- Services dropdown expanded to all 7 service pages

---

## Copy Generation Log

The following copy was generated from the trade content library or written fresh (not extracted from prospect site):

- Hero headline and description
- About section heading and both body paragraphs (expanded from thin source copy)
- All 5 testimonials (site has 93 real reviews but text was not extractable)
- All 6 FAQ items (electrician-specific, Palm Beach County-specific)
- All 3 pricing cards (no pricing shown on prospect site)
- All 3 blog post titles and excerpts
- All 6 "Why Choose Us" cards (`data/why-choose.ts` + `WhyChooseSection.tsx`)
- CTA section copy (both columns)
- Fleet/Equipment section heading and intro paragraph
- All 7 service detail page content (intro, whatWeDo, whyChooseUs bullets)

Source copy that WAS extracted and used verbatim or adapted:
- Business name, license number, phone, address
- Service names (all extracted from homepage description)
- "12+ years of industry experience" (sourced from site)
- "family-owned Master Electrician" (sourced from site)
- "EC13013904" (extracted from site)
- "Customer Satisfaction Guaranteed" (site tagline — adapted for Why Choose Us)
- Service area: Palm Beach County (extracted from site)
- Founded date: July 29, 2022 (extracted from site)

---

## SEO Scaffolding

| Item | Status | Notes |
|------|--------|-------|
| robots.ts | Created — disallows all (staging block) | Update to allow when moving to production domain |
| sitemap.ts | Created — covers all 7 service routes + standard routes | Replace `[TODO: production-domain]` |
| LocalBusiness JSON-LD | Added to `app/layout.tsx` | Trade type: `Electrician` |
| Root metadata (title, description, OG, Twitter) | Done | Template format with `%s` |
| Production domain | TODO: confirm | Used `[TODO: production-domain]` throughout |
| Business hours | Mo-Su 00:00-24:00 | Site explicitly states "Open 24/7" — set in JSON-LD |
| OG image (1200x630) | TODO: add to `/public/og-image.jpg` | |

---

## TODOs for Client Before Launch

| Item | File | Notes |
|------|------|-------|
| Logo (header) | `public/logo.png` | Replace with Benitez Electric logo (200×44) |
| Logo (footer) | `public/images/logo-image-50.png` | Replace with Benitez Electric logo (239×58) |
| Hero video | `public/videos/hero.mp4` | Upload client video; update poster at `public/images/hero-poster.jpg` |
| About photo | `public/images/about-row.webp` | Replace with team/job-site photo |
| Service card images (4×) | `data/services.ts` | Images 1–4 — run image-library-matcher |
| Equipment photos (3×) | `FleetSection.tsx` | `/images/equipment-1.jpg` through `equipment-3.jpg` |
| OG image | `public/og-image.jpg` | Add 1200×630 image for social sharing |
| Testimonials | `data/testimonials.ts` | Pull real Google/Yelp reviews from 4.9★/93-review profile. Add real avatar photos. |
| Pricing | `data/pricing.ts` | Confirm actual service pricing with client before launch |
| Blog posts | `data/blog.ts` | Replace all 3 placeholders with real content |
| Production domain | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` | Update all `[TODO: production-domain]` instances |
| Email address | `components/custom/contact/ContactSection.tsx` | Confirm email address — not on site |
| Facebook social link | `Footer.tsx`, `ContactSection.tsx` | No social profiles found — confirm with client |
| Instagram social link | `Footer.tsx`, `ContactSection.tsx` | No social profiles found — confirm with client |
| Google Maps embed | `app/contact-us/page.tsx` | Verify Maps iframe resolves to correct address (620 S N St, Lake Worth Beach) |
| Avatar images | `public/images/` | Save as avatar-1.png through avatar-5.png when real reviews added |
| Blog post images | `public/images/blog-2.png`, `blog-3.png` | Replace with electrician-relevant images |
| Second email/contact | — | Site had no email — may need to add contact form submission endpoint |
