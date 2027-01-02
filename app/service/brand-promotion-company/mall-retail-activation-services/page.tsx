import type { Metadata } from "next";
import MallRetailClient from "./MallRetailClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/brand-promotion-company/mall-retail-activation-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Mall & Retail Activations by Expert Brand Promotion Organisers",
  description:
    "Expert mall and retail activation services by professional brand promotion organisers. We plan and execute high-impact mall activations, retail branding, experiential marketing, sampling, and lead generation across Delhi NCR and India.",
  keywords: [
    "mall and retail activations",
    "brand promotion organisers",
    "retail activation services",
    "mall activation agency Delhi NCR",
    "retail brand promotion company",
    "experiential marketing in malls",
    "in-mall brand activations",
    "retail branding and promotions",
    "mall activation organisers India",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Mall & Retail Activations by Expert Brand Promotion Organisers",
    description:
      "Expert mall and retail activation services by professional brand promotion organisers. We plan and execute high-impact mall activations, retail branding, experiential marketing, sampling, and lead generation across Delhi NCR and India.",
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
    title: "Mall & Retail Activations by Expert Brand Promotion Organisers",
    description:
      "Expert mall and retail activation services by professional brand promotion organisers. We plan and execute high-impact mall activations, retail branding, experiential marketing, sampling, and lead generation across Delhi NCR and India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "What are Mall & Retail Activations by Expert Brand Promotion Organisers?",
    answer:
      "Mall & Retail Activations by Expert Brand Promotion Organisers are strategic on-ground brand promotion campaigns conducted inside malls and high-footfall retail spaces. These activations are designed to engage shoppers directly through interactive experiences, product demos, sampling, and visual branding to increase brand awareness, leads, and sales.",
  },
  {
    question: "Why should brands invest in mall and retail activations for brand promotion?",
    answer:
      "Mall and retail activations allow brands to interact with consumers at the point of purchase. Unlike traditional advertising, Mall & Retail Activations by Expert Brand Promotion Organisers create real-time engagement, build trust, encourage product trials, and drive impulse buying in a natural retail environment.",
  },
  {
    question: "Which types of brands benefit most from mall and retail activation campaigns?",
    answer:
      "Mall & Retail Activations by Expert Brand Promotion Organisers work best for FMCG brands, electronics, fashion and lifestyle labels, beauty and personal care brands, startups, D2C brands, and corporate brands looking to enter competitive markets or launch new products.",
  },
  {
    question: "What services are included in mall and retail activation management?",
    answer:
      "Expert Brand Promotion Organisers provide end-to-end mall activation services, including concept development, mall permissions, kiosk and stall design, staffing, product demos, sampling, lead generation, on-ground execution, and post-event performance reporting.",
  },
  {
    question: "Do you provide customized mall activation strategies for different brands?",
    answer:
      "Yes. Mall & Retail Activations by Expert Brand Promotion Organisers are fully customized based on brand objectives, target audience, product category, budget, and mall location. Every activation is tailored to align with the brand's marketing goals and identity.",
  },
  {
    question: "How do interactive and experiential retail activations help brand visibility?",
    answer:
      "Interactive and experiential Mall & Retail Activations by Expert Brand Promotion Organisers increase dwell time, audience participation, and social sharing. Activities like AR/VR experiences, games, contests, and influencer-led events create memorable brand interactions and boost both offline and online visibility.",
  },
  {
    question: "Do you provide trained brand promoters and brand ambassadors for mall activations?",
    answer:
      "Yes. We provide professionally trained brand promoters, product demonstrators, and brand ambassadors for Mall & Retail Activations. Our team is briefed on brand messaging, product knowledge, and engagement techniques to ensure consistent and impactful consumer interactions.",
  },
  {
    question: "How is ROI measured for mall and retail activation campaigns?",
    answer:
      "ROI for Mall & Retail Activations by Expert Brand Promotion Organisers is measured through footfall engagement data, number of leads generated, sampling reach, sales impact, customer feedback, and detailed post-activation reports with visual documentation.",
  },
  {
    question: "In which locations do you execute mall and retail activations?",
    answer:
      "We execute Mall & Retail Activations across Delhi NCR, including Delhi, Noida, Gurgaon, Faridabad, and Ghaziabad, as well as pan-India retail locations. Expert Brand Promotion Organisers ensure consistent execution for both single-city and nationwide campaigns.",
  },
  {
    question: "How can brands get started with Mall & Retail Activations by Expert Brand Promotion Organisers?",
    answer:
      "Brands can get started by sharing their campaign objectives, target audience, and preferred locations. Our team of Expert Brand Promotion Organisers then designs a tailored mall and retail activation strategy focused on maximizing brand visibility, engagement, and measurable results.",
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
      name: "Mall Retail Activation Services",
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
export default function MallRetailPage() {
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
      <MallRetailClient faqs={faqs} />
    </>
  );
}