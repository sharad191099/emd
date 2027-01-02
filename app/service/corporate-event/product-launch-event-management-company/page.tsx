import type { Metadata } from "next";
import ProductLaunchClient from "./ProductLaunchClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event/product-launch-event-management-company`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Product Launch Event Management Company | EMD",
  description:
    "Professional product launch event management company in Delhi NCR for brand and corporate launches. End-to-end planning, venue, stage setup, AV/LED, branding, guest management, media coordination, and launch-day execution in Delhi, Noida, Gurgaon, Faridabad & Ghaziabad.",
  keywords: [
    "product launch event management company Delhi NCR",
    "product launch event planner Delhi",
    "product launch event organizer Noida",
    "product launch event management Gurgaon",
    "brand launch event company Delhi",
    "corporate product launch event planning",
    "product launch event production Delhi NCR",
    "product launch AV LED sound lighting",
    "product reveal stage setup Delhi",
    "product launch branding and printing",
    "guest invitation RSVP registration desk",
    "media PR influencer coordination for product launch",
    "product demo zone setup",
    "product launch photography videography aftermovie",
    "product launch event company Faridabad",
    "product launch event organizer Ghaziabad",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Product Launch Event Management Company | EMD",
    description:
      "Professional product launch event management company in Delhi NCR for brand and corporate launches. End-to-end planning, venue, stage setup, AV/LED, branding, guest management, media coordination, and launch-day execution in Delhi, Noida, Gurgaon, Faridabad & Ghaziabad.",
    url: pageUrl,
    siteName: "Event Management Delhi",
    images: [
      {
        url: `${siteUrl}/assets/img/event-management-delhi-com.jpg`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Product Launch Event Management Company | EMD",
    description:
      "Professional product launch event management company in Delhi NCR for brand and corporate launches. End-to-end planning, venue, stage setup, AV/LED, branding, guest management, media coordination, and launch-day execution in Delhi, Noida, Gurgaon, Faridabad & Ghaziabad.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What does a Product Launch Event Management Company in Delhi NCR do?",
    answer:
      "A Product Launch Event Management Company in Delhi NCR handles end-to-end planning and execution of launch events. This includes concept creation, venue selection, stage and AV setup, branding, guest management, media coordination, and on-ground event execution to ensure a smooth and impactful product launch.",
  },
  {
    question: "2. Do you manage corporate and brand product launches of all sizes?",
    answer:
      "Yes. We manage product launch events of all scales, from small internal corporate launches and dealer meets to large-scale public product reveals with media, influencers, and high guest footfall across Delhi, Noida, Gurgaon, Faridabad, and Ghaziabad.",
  },
  {
    question: "3. What types of product launches do you organize?",
    answer:
      "We organize launches for FMCG products, mobile apps, tech gadgets, automobiles, fashion brands, retail stores, corporate services, startups, and new business offerings. Our product launch event services are customized based on industry and target audience.",
  },
  {
    question: "4. Can you help with product launch venues in Delhi, Noida, and Gurgaon?",
    answer:
      "Yes. We assist with venue selection and booking across Delhi NCR, including 5-star hotels, banquet halls, convention centers, malls, auditoriums, outdoor venues, corporate offices, and studio setups for hybrid or virtual product launches.",
  },
  {
    question: "5. Do you provide stage setup, LED walls, sound, and lighting for product launches?",
    answer:
      "Absolutely. Our product launch event management services include complete stage fabrication, LED video walls, professional sound systems, stage lighting, special effects, and technical crew to ensure a flawless product reveal experience.",
  },
  {
    question: "6. Do you handle branding and printing for product launch events?",
    answer:
      "Yes. We manage all event branding requirements such as stage backdrops, standees, welcome boards, media walls, product display units, kiosks, banners, brochures, passes, badges, and other printed collateral to maintain strong brand visibility throughout the event.",
  },
  {
    question: "7. Can you manage guest invitations, RSVP, and registration desks?",
    answer:
      "Yes. We handle guest invitations, RSVP tracking, registration desks, badge printing, entry management, and VIP coordination. Our trained staff ensures smooth guest handling for corporate leaders, media, influencers, and business partners.",
  },
  {
    question: "8. Do you arrange media coverage and PR support for product launches?",
    answer:
      "Yes. We assist with basic media coordination, press invite setup, media walls, photography, videography, and content creation suitable for PR and digital platforms. Media support can be customized based on your launch objectives.",
  },
  {
    question: "9. What is the cost of hiring a Product Launch Event Management Company?",
    answer:
      "The cost of a product launch event depends on factors such as guest count, venue type, stage size, AV setup, LED walls, branding, entertainment, photography, and hospitality. We offer flexible and customizable packages based on your budget and requirements.",
  },
  {
    question:
      "10.Why should I choose your Product Launch Event Management Company in Delhi NCR?",
    answer:
      "We offer experienced event managers, reliable vendor networks, creative launch concepts, transparent pricing, and professional execution. Our team ensures your product launch in Delhi NCR is well-planned, visually strong, and aligned with your business goals.",
  },
];

/* ============================================================
   JSON-LD SCHEMAS
   ============================================================ */

// 1. BreadcrumbList (4 levels)
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Service", item: `${siteUrl}/service` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Corporate Event",
      item: `${siteUrl}/service/corporate-event`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Product Launch Event Management Company",
      item: pageUrl,
    },
  ],
};

// 2. Organization
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Event Management company",
  url: siteUrl,
  logo: `${siteUrl}/assets/img/logo/event-management-company-in-delhi.webp`,
  description:
    "Looking for an Event Management Company in Delhi? Hire the best planners for corporate events, weddings, parties, and exhibitions in Delhi NCR.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "214 ABC Tower, Sector 135",
    addressLocality: "Noida",
    addressRegion: "UP",
    postalCode: "201301",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9810617123",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["en", "hi"],
  },
};

// 3. Service
const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Corporate Event Management Services",
  description:
    "Professional corporate event management services in Delhi NCR including conferences, product launches, annual meetings, and corporate celebrations.",
  serviceType: "Corporate Event Management Services",
  url: pageUrl,
  areaServed: { "@type": "AdministrativeArea", name: "Delhi NCR" },
  provider: {
    "@type": "Organization",
    name: "Event Management Delhi",
    url: siteUrl,
    logo: `${siteUrl}/assets/img/event-management-delhi-com.jpg`,
  },
};

// 4. ProfessionalService
const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Event Management Delhi",
  url: `${siteUrl}/`,
  description: "Professional event management services in Delhi NCR.",
  image: `${siteUrl}/assets/img/exhibition-organiser.jpg`,
  areaServed: { "@type": "AdministrativeArea", name: "Delhi NCR" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi NCR",
    addressCountry: "IN",
  },
};

// 5. FAQPage
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/* ============================================================
   PAGE COMPONENT
   ============================================================ */
export default function ProductLaunchPage() {
  const schemas = [
    breadcrumbSchema,
    organizationSchema,
    serviceSchema,
    professionalServiceSchema,
    faqSchema,
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ProductLaunchClient faqs={faqs} />
    </>
  );
}