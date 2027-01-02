import type { Metadata } from "next";
import ThemeShowsClient from "./ThemeShowsClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event-entertainment-services/theme-based-shows-acts-event-entertainment-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Theme-Based Shows & Acts Services for Immersive Event Entertainment Experiences",
  description:
    "Professional theme-based shows and acts services for corporate events, award ceremonies, product launches, conferences, brand events, and public shows. End-to-end themed event entertainment services with creative planning, performers, costumes, choreography, and technical execution across Delhi NCR and India.",
  keywords: [
    "theme-based shows and acts",
    "themed event entertainment services",
    "immersive event entertainment",
    "corporate theme-based shows",
    "award ceremony themed performances",
    "cultural theme shows",
    "experiential event entertainment",
    "themed acts for events",
    "event entertainment services India",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Theme-Based Shows & Acts Services for Immersive Event Entertainment Experiences",
    description:
      "Professional theme-based shows and acts services for corporate events, award ceremonies, product launches, conferences, brand events, and public shows. End-to-end themed event entertainment services with creative planning, performers, costumes, choreography, and technical execution across Delhi NCR and India.",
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
    title: "Theme-Based Shows & Acts Services for Immersive Event Entertainment Experiences",
    description:
      "Professional theme-based shows and acts services for corporate events, award ceremonies, product launches, conferences, brand events, and public shows. End-to-end themed event entertainment services with creative planning, performers, costumes, choreography, and technical execution across Delhi NCR and India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "What are Theme-Based Shows & Acts services?",
    answer:
      "Our Theme-Based Shows & Acts services are professionally planned entertainment performances designed around a specific event theme, concept, or brand story. We create and execute immersive shows that align with your event objectives, audience profile, and visual identity as part of our Event Entertainment Services.",
  },
  {
    question: "Do you provide Theme-Based Shows & Acts for corporate events?",
    answer:
      "Yes, we provide Theme-Based Shows & Acts for corporate events such as conferences, annual meetings, leadership summits, employee engagement programs, and corporate gala dinners. Our performances are structured to match corporate values while delivering engaging and high-quality entertainment.",
  },
  {
    question: "Can you design Theme-Based Shows & Acts according to our event concept?",
    answer:
      "Absolutely. We design custom Theme-Based Shows & Acts based on your event concept, brand messaging, audience expectations, and venue layout. From creative planning to final execution, every performance is tailored to your event's theme.",
  },
  {
    question: "Do you offer Theme-Based Shows & Acts for award ceremonies and stage events?",
    answer:
      "Yes, we provide Theme-Based Shows & Acts for award ceremonies, gala nights, and stage-driven events. Our performances are synchronized with award segments, timelines, and stage flow to ensure a smooth, elegant, and engaging event experience.",
  },
  {
    question: "Are cultural and traditional Theme-Based Shows & Acts available?",
    answer:
      "Yes, we offer cultural and traditional Theme-Based Shows & Acts suitable for corporate celebrations, government events, institutional programs, and cultural evenings. We ensure cultural accuracy, professional choreography, and visually rich presentations.",
  },
  {
    question: "Do your Theme-Based Shows & Acts include costumes, choreography, and styling?",
    answer:
      "Yes, our Theme-Based Shows & Acts services include complete coordination of costumes, props, choreography, hair, makeup, and performance styling. We ensure visual consistency and polished presentation aligned with the event theme.",
  },
  {
    question: "Can Theme-Based Shows & Acts be used for product launches and brand events?",
    answer:
      "Yes, we provide Theme-Based Shows & Acts for product launches and brand events to help tell the product story through performance. Our themed acts support brand messaging, audience engagement, and experiential marketing goals.",
  },
  {
    question: "Do you handle technical production for Theme-Based Shows & Acts?",
    answer:
      "Yes, we manage technical production for Theme-Based Shows & Acts, including stage planning, sound, lighting, LED visuals, cue coordination, and rehearsals. Our team ensures flawless synchronization between performers and technical execution.",
  },
  {
    question: "Do you provide Theme-Based Shows & Acts for large public events?",
    answer:
      "Yes, we offer large-format Theme-Based Shows & Acts for public events, festivals, college events, city celebrations, and brand activations. Our performers are experienced in handling high-energy audiences and large-scale stages.",
  },
  {
    question: "Do you provide Theme-Based Shows & Acts services across India?",
    answer:
      "Yes, we provide Theme-Based Shows & Acts services across Delhi NCR and Pan India, including Mumbai, Bangalore, Pune, Hyderabad, Jaipur, Chandigarh, and other major cities. We ensure consistent quality and professional execution across locations.",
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
      name: "Theme Based Shows Acts Event Entertainment Services",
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
export default function ThemeShowsPage() {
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
      <ThemeShowsClient faqs={faqs} />
    </>
  );
}