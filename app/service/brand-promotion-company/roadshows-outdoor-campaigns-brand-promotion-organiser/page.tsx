import type { Metadata } from "next";
import RoadshowsClient from "./RoadshowsClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/brand-promotion-company/roadshows-outdoor-campaigns-brand-promotion-organiser`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Roadshows & Outdoor Campaigns by Expert Brand Promotion Organiser",
  description:
    "Expert roadshows and outdoor campaign services by professional brand promotion organisers. We plan and execute high-impact roadshows, outdoor brand activations, mobile promotions, product sampling, and experiential marketing campaigns across Delhi NCR and India.",
  keywords: [
    "roadshows and outdoor campaigns",
    "brand promotion organiser",
    "outdoor brand promotion services",
    "roadshow marketing company Delhi NCR",
    "outdoor campaign organisers India",
    "mobile roadshow promotions",
    "experiential outdoor marketing",
    "brand activation roadshows",
    "outdoor brand activations",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Roadshows & Outdoor Campaigns by Expert Brand Promotion Organiser",
    description:
      "Expert roadshows and outdoor campaign services by professional brand promotion organisers. We plan and execute high-impact roadshows, outdoor brand activations, mobile promotions, product sampling, and experiential marketing campaigns across Delhi NCR and India.",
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
    title: "Roadshows & Outdoor Campaigns by Expert Brand Promotion Organiser",
    description:
      "Expert roadshows and outdoor campaign services by professional brand promotion organisers. We plan and execute high-impact roadshows, outdoor brand activations, mobile promotions, product sampling, and experiential marketing campaigns across Delhi NCR and India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question:
      "What roadshow and outdoor campaign services do you provide as a brand promotion organiser?",
    answer:
      "As an Expert Brand Promotion Organiser, we provide end-to-end roadshows and outdoor campaign services, including campaign strategy, creative branding, roadshow vans, permissions, staffing, live activations, product demos, sampling, lead generation, and complete on-ground execution across Delhi NCR and pan-India.",
  },
  {
    question:
      "Why should brands choose professional roadshows & outdoor campaigns for promotion?",
    answer:
      "Roadshows & Outdoor Campaigns by Expert Brand Promotion Organiser allow brands to connect directly with audiences in high-footfall public spaces. These campaigns create instant visibility, stronger recall, real-time engagement, and faster market penetration compared to standalone digital advertising.",
  },
  {
    question: "Do you manage roadshow campaigns from planning to execution?",
    answer:
      "Yes. We manage roadshows and outdoor campaigns from concept to completion. Our services include location mapping, branding design, permissions, logistics, manpower, daily operations, technical setup, and post-campaign reporting—ensuring a seamless experience for brands.",
  },
  {
    question: "What types of outdoor brand promotion campaigns do you execute?",
    answer:
      "We execute a wide range of outdoor brand promotion campaigns, including branded roadshow vans, mobile marketing units, product launch roadshows, sampling campaigns, live demos, awareness drives, corporate roadshows, and multi-city outdoor activations.",
  },
  {
    question: "In which locations do you run roadshows and outdoor campaigns?",
    answer:
      "We run Roadshows & Outdoor Campaigns across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, and other metro and tier-2 cities in India. Our strong local vendor network allows us to scale campaigns efficiently without compromising quality.",
  },
  {
    question: "Do you provide branded roadshow vans and mobile activation units?",
    answer:
      "Yes. As an Expert Brand Promotion Organiser, we provide fully customized branded roadshow vans and mobile units equipped with LED screens, sound systems, product display zones, and interactive branding to maximize visibility and audience engagement.",
  },
  {
    question: "Do you arrange brand promoters and brand ambassadors for outdoor campaigns?",
    answer:
      "Absolutely. We provide trained brand promoters, emcees, and brand ambassadors for roadshows and outdoor campaigns. Our team is professionally briefed to communicate your brand message clearly, engage audiences, and drive participation and lead generation.",
  },
  {
    question: "Can roadshows be combined with mall activations and retail promotions?",
    answer:
      "Yes. We specialize in integrated brand promotion campaigns that combine roadshows, outdoor activations, mall activations, and retail promotions. This approach ensures controlled engagement inside malls and high-reach visibility outdoors, improving overall campaign impact.",
  },
  {
    question: "How do you measure the success of roadshows and outdoor campaigns?",
    answer:
      "Our Roadshows & Outdoor Campaigns by Expert Brand Promotion Organiser are ROI-driven. We track engagement levels, leads generated, sampling reach, footfall impact, audience interaction, and sales influence, supported by detailed post-campaign reports.",
  },
  {
    question:
      "Which industries do you serve with roadshows and outdoor brand promotions?",
    answer:
      "We provide roadshows and outdoor campaigns for FMCG, real estate, automobiles, EV brands, education, healthcare, technology, retail, lifestyle brands, banking, and corporate clients. Every campaign is tailored to industry-specific goals and compliance requirements.",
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
      name: "Brand Promotion Company",
      item: `${siteUrl}/service/brand-promotion-company`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Roadshows Outdoor Campaigns Brand Promotion Organiser",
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
  name: "Brand Promotion Company",
  description:
    "Result-driven brand promotion services in Delhi NCR including mall activations, roadshows, and experiential marketing.",
  serviceType: "Brand Promotion Company",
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
export default function RoadshowsPage() {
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
      <RoadshowsClient faqs={faqs} />
    </>
  );
}