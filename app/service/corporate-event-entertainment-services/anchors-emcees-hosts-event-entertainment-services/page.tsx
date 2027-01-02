import type { Metadata } from "next";
import AnchorsEmceesClient from "./AnchorsEmceesClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event-entertainment-services/anchors-emcees-hosts-event-entertainment-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Anchors, Emcees & Hosts Services for Professional Event Entertainment",
  description:
    "Professional anchors, emcees, and hosts services for corporate events, conferences, award ceremonies, product launches, public events, and brand activations. End-to-end event entertainment services across Delhi NCR and India.",
  keywords: [
    "anchors emcees hosts services",
    "event anchors and emcees",
    "professional event hosts",
    "corporate event anchors",
    "award ceremony emcees",
    "conference anchors India",
    "multilingual event hosts",
    "event entertainment services",
    "stage host booking India",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Anchors, Emcees & Hosts Services for Professional Event Entertainment",
    description:
      "Professional anchors, emcees, and hosts services for corporate events, conferences, award ceremonies, product launches, public events, and brand activations. End-to-end event entertainment services across Delhi NCR and India.",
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
    title: "Anchors, Emcees & Hosts Services for Professional Event Entertainment",
    description:
      "Professional anchors, emcees, and hosts services for corporate events, conferences, award ceremonies, product launches, public events, and brand activations. End-to-end event entertainment services across Delhi NCR and India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "Do you provide professional Anchors, Emcees, and Hosts for events?",
    answer:
      "Yes. We provide professional Anchors, Emcees, and Hosts services as part of our Event Entertainment Services, managing everything from selection to on-ground execution.",
  },
  {
    question: "What types of events do you provide Anchors and Emcees for?",
    answer:
      "We provide Anchors, Emcees, and Hosts for corporate events, conferences, award ceremonies, product launches, brand events, public programs, and large-scale live events.",
  },
  {
    question: "Do you offer corporate event anchors and emcees?",
    answer:
      "Yes. We provide corporate event anchors and emcees for annual meetings, leadership summits, seminars, town halls, employee engagement programs, and business networking events.",
  },
  {
    question: "Can you arrange Anchors and Hosts for award ceremonies?",
    answer:
      "Yes. We provide award ceremony anchors, emcees, and hosts who manage stage flow, audience engagement, announcements, and timing with complete professionalism.",
  },
  {
    question:
      "Do you provide Anchors and Emcees for product launches and brand events?",
    answer:
      "Yes. Our Anchors, Emcees, and Hosts services for product launches and brand events focus on clear brand messaging, structured storytelling, and smooth coordination with AV and speakers.",
  },
  {
    question: "Do you offer multilingual Anchors, Emcees, and Hosts?",
    answer:
      "Yes. We provide multilingual anchors and emcees in English, Hindi, and regional languages for pan-India corporate events, public programs, and multi-city brand activations.",
  },
  {
    question: "Do you handle script coordination and show flow management?",
    answer:
      "Yes. Our Anchors, Emcees, and Hosts services include script coordination, cue alignment, speaker introductions, award announcements, and real-time show flow management.",
  },
  {
    question: "Are your Anchors and Emcees managed on-ground during the event?",
    answer:
      "Yes. We provide complete on-ground coordination, where our anchors work closely with event planners, production teams, and technical crews to ensure seamless execution.",
  },
  {
    question: "Do you provide Anchors and Emcees for large public and live events?",
    answer:
      "Yes. We provide professional anchors and emcees for concerts, festivals, college events, city-level celebrations, and public brand events, ensuring crowd control and stage discipline.",
  },
  {
    question: "In which locations do you provide Anchors, Emcees & Hosts services?",
    answer:
      "We provide Anchors, Emcees, and Hosts services across Delhi NCR and pan-India, including Delhi, Noida, Gurgaon, Mumbai, Bangalore, Pune, Hyderabad, Jaipur, and more.",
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
      name: "Corporate Event Entertainment Services",
      item: `${siteUrl}/service/corporate-event-entertainment-services`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Anchors Emcees Hosts Event Entertainment Services",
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
  name: "Corporate Event Entertainment Services",
  description:
    "Corporate event entertainment services in Delhi NCR including artists, live bands, celebrity appearances, and themed performances.",
  serviceType: "Corporate Event Entertainment Services",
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
export default function AnchorsEmceesPage() {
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
      <AnchorsEmceesClient faqs={faqs} />
    </>
  );
}