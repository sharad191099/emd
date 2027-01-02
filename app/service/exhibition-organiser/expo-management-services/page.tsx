import type { Metadata } from "next";
import ExpoManagementClient from "./ExpoManagementClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/exhibition-organiser/expo-management-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Expo Management Services | EMD",
  description:
    "Professional expo management services in Delhi NCR. End-to-end planning, stalls, branding, AV, registration, logistics, and on-ground execution.",
  keywords: [
    "expo management services",
    "expo management company in Delhi NCR",
    "exhibition management services",
    "trade show management company",
    "exhibition organizer in Delhi NCR",
    "expo planning and execution",
    "exhibition event management company",
    "B2B expo management",
    "B2C exhibition services",
    "corporate expo management",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Expo Management Services | EMD",
    description:
      "Professional expo management services in Delhi NCR. End-to-end planning, stalls, branding, AV, registration, logistics, and on-ground execution.",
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
    title: "Expo Management Services | EMD",
    description:
      "Professional expo management services in Delhi NCR. End-to-end planning, stalls, branding, AV, registration, logistics, and on-ground execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What are Expo Management Services in Delhi NCR?",
    answer:
      "Expo Management Services in Delhi NCR cover complete planning, coordination, and execution of exhibitions and trade shows. This includes venue coordination, stall setup, branding, registration, technical production, manpower, security, and smooth on-ground management from setup to dismantling.",
  },
  {
    question: "2. Do you provide end-to-end expo management services?",
    answer:
      "Yes. We offer end-to-end Expo Management Services, handling everything from concept planning, exhibitor coordination, stall fabrication, branding, AV setup, registration management, and final closure, so clients don't need to manage multiple vendors.",
  },
  {
    question: "3. What types of exhibitions do you manage?",
    answer:
      "We manage all types of exhibitions, including trade fairs, industrial expos, corporate exhibitions, B2B and B2C expos, consumer exhibitions, government expos, startup expos, real estate expos, technology expos, and public exhibitions.",
  },
  {
    question: "4. Do you offer Expo Management Services for exhibitors as well as organizers?",
    answer:
      "Yes. Our Expo Management Services support both expo organizers and individual exhibitors. For exhibitors, we handle stall design, fabrication, branding, staffing, demo setups, and visitor engagement to maximize lead generation.",
  },
  {
    question: "5. Which locations do you cover for expo management?",
    answer:
      "We provide Expo Management Services across Delhi NCR, including Delhi, Noida, Gurgaon, Greater Noida, Faridabad, and Ghaziabad. PAN India execution is also available depending on project scope and duration.",
  },
  {
    question: "6. Can you manage stall design and fabrication for exhibitions?",
    answer:
      "Absolutely. We design and build standard octanorm stalls, custom exhibition stalls, pavilions, entrance gates, and branded zones. All stall fabrication follows venue guidelines and safety norms.",
  },
  {
    question: "7. Do you handle expo registration and visitor management systems?",
    answer:
      "Yes. We manage visitor registration counters, exhibitor passes, vendor entry control, help desks, and crowd flow. QR-based registration and digital entry systems can also be arranged for large expos.",
  },
  {
    question: "8. What technical services are included in Expo Management?",
    answer:
      "Our Expo Management Services include stage setup, sound systems, LED walls, lighting, truss and rigging, live announcements, and full-day technical support for inaugurations, demos, and panel discussions.",
  },
  {
    question: "9. How much does Expo Management Services cost in Delhi NCR?",
    answer:
      "The cost of Expo Management Services depends on venue size, number of stalls, event duration, branding requirements, technical setup, manpower, and logistics. We offer flexible packages to match different budgets and execution levels.",
  },
  {
    question: "10. Why should we hire a professional Expo Management Company in Delhi NCR?",
    answer:
      "A professional Expo Management Company ensures timely setup, compliance with venue rules, smooth coordination, strong branding, better visitor experience, and stress-free execution—allowing you to focus on networking, sales, and business growth.",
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
      name: "Exhibition Organiser",
      item: `${siteUrl}/service/exhibition-organiser`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Expo Management Services",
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
  name: "Exhibition Organiser Services",
  description:
    "Expert exhibition organiser services in Delhi NCR for trade shows, expos, booth design, and exhibition management.",
  serviceType: "Exhibition Organiser Services",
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
export default function ExpoManagementPage() {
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
      <ExpoManagementClient faqs={faqs} />
    </>
  );
}