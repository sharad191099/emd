import type { Metadata } from "next";
import ProductLaunchBtlClient from "./ProductLaunchBtlClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/brand-promotion-company/product-launch-btl-promotion-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Product Launch & BTL Promotions by Expert Brand Promotion Organiser",
  description:
    "Expert product launch and BTL promotion services by professional brand promotion organisers. High-impact activations, roadshows, mall and retail campaigns across India.",
  keywords: [
    "product launch services",
    "BTL promotions",
    "brand promotion organiser",
    "below the line marketing",
    "product launch campaign India",
    "mall activations",
    "retail activations",
    "roadshows",
    "mobile van promotions",
    "experiential marketing",
    "brand activation services",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Product Launch & BTL Promotions by Expert Brand Promotion Organiser",
    description:
      "Expert product launch and BTL promotion services by professional brand promotion organisers. High-impact activations, roadshows, mall and retail campaigns across India.",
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
    title: "Product Launch & BTL Promotions by Expert Brand Promotion Organiser",
    description:
      "Expert product launch and BTL promotion services by professional brand promotion organisers. High-impact activations, roadshows, mall and retail campaigns across India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "What Product Launch & BTL Promotions services do you provide?",
    answer:
      "As a professional Brand Promotion Organiser, we provide end-to-end Product Launch & BTL Promotions services, including launch strategy, location planning, branding, permissions, promoters, on-ground execution, product demos, sampling, lead generation, and post-campaign reporting.",
  },
  {
    question:
      "How do your Product Launch & BTL Promotions help brands enter the market effectively?",
    answer:
      "Our Product Launch & BTL Promotions are designed to create controlled brand messaging, direct audience interaction, and immediate visibility. We help brands connect with consumers at the ground level, influence buying decisions, and establish strong market presence from day one.",
  },
  {
    question: "Do you manage complete product launch campaigns from planning to execution?",
    answer:
      "Yes. We manage complete product launch campaigns under one roof, including concept planning, venue or location coordination, stage and AV setup, branding production, staffing, supervision, and execution—ensuring a seamless and professional launch experience.",
  },
  {
    question: "What types of BTL Promotions do you execute for brands?",
    answer:
      "We execute a wide range of BTL Promotions, including mall activations, retail store promotions, roadshow-based BTL campaigns, corporate park activations, residential society promotions, sampling drives, and product demo campaigns tailored to brand objectives.",
  },
  {
    question: "Do you offer mall and retail activations for product launches?",
    answer:
      "Yes. We specialize in mall and retail Product Launch & BTL Promotions, including kiosk design, stall setup, mall permissions, trained promoters, and customer engagement planning—ideal for FMCG, electronics, lifestyle, and retail brands.",
  },
  {
    question: "Can you run roadshow and mobile van campaigns as part of BTL Promotions?",
    answer:
      "Absolutely. Our mobile van and roadshow-based BTL Promotions provide wide-area coverage through branded vehicles, planned routes, live announcements, and on-ground activations—perfect for mass-market product launches and regional brand penetration.",
  },
  {
    question: "Do you provide trained promoters and brand ambassadors for BTL campaigns?",
    answer:
      "Yes. We provide trained brand promoters, product demonstrators, and campaign supervisors for all Product Launch & BTL Promotions. Every team member is briefed on brand messaging, product USPs, and engagement goals to ensure professional brand representation.",
  },
  {
    question: "Which industries do you serve with Product Launch & BTL Promotions?",
    answer:
      "We deliver Product Launch & BTL Promotions for FMCG, real estate, automobiles, EV brands, retail, lifestyle, corporate, and service-based industries, with campaign formats customized according to industry behavior and audience expectations.",
  },
  {
    question: "In which cities do you execute Product Launch & BTL Promotions?",
    answer:
      "We execute Product Launch & BTL Promotions across Delhi NCR and pan-India, including Delhi, Noida, Gurgaon, Mumbai, Bangalore, Pune, Hyderabad, Chandigarh, Jaipur, and other key markets—ensuring consistent quality nationwide.",
  },
  {
    question:
      "Why should brands choose you as their Product Launch & BTL Promotions partner?",
    answer:
      "Brands choose us for strategic planning, in-house production, experienced on-ground teams, transparent coordination, and measurable results. As a trusted Brand Promotion Organiser, we deliver Product Launch & BTL Promotions that are structured, scalable, and results-driven.",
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
      name: "Product Launch BTL Promotion Services",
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
export default function ProductLaunchBtlPage() {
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
      <ProductLaunchBtlClient faqs={faqs} />
    </>
  );
}