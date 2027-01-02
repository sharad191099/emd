import type { Metadata } from "next";
import ConferenceClient from "./ConferenceClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event/conference-seminar-event-management-company`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Conference & Seminar Event Management Company | EMD",
  description:
    "Professional conference and seminar event management company in Delhi NCR offering end-to-end planning, AV, branding, registration, and hospitality services.",
  keywords: [
    "conference event management company Delhi NCR",
    "seminar event organizer Delhi",
    "corporate conference planner",
    "seminar management services",
    "conference planners in Delhi NCR",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Conference & Seminar Event Management Company | EMD",
    description:
      "Professional conference and seminar event management company in Delhi NCR offering end-to-end planning, AV, branding, registration, and hospitality services.",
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
    title: "Conference & Seminar Event Management Company | EMD",
    description:
      "Professional conference and seminar event management company in Delhi NCR offering end-to-end planning, AV, branding, registration, and hospitality services.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question:
      "1. What services does a conference and seminar event management company in Delhi NCR provide?",
    answer:
      "A professional conference and seminar event management company in Delhi NCR handles end-to-end planning, coordination, and execution. This includes venue selection, stage setup, AV management, branding, registration, guest handling, speaker coordination, hospitality, and on-ground event management for corporate conferences and seminars.",
  },
  {
    question: "2. Do you manage corporate conferences and seminars of all sizes?",
    answer:
      "Yes. We manage conferences and seminars of all scales, from small business seminars with 30–50 delegates to large corporate conferences with 1,000+ attendees across Delhi, Noida, Gurgaon, Faridabad, and Ghaziabad.",
  },
  {
    question:
      "3. Can you help with venue selection for conferences in Delhi, Noida, and Gurgaon?",
    answer:
      "Absolutely. We assist in selecting and managing conference venues such as five-star hotels, convention centers, auditoriums, banquet halls, and corporate spaces in Delhi NCR based on your audience size, event format, and budget.",
  },
  {
    question:
      "4. Do you provide complete AV and technical support for seminars and conferences?",
    answer:
      "Yes. Our conference event management services include full AV support such as sound systems, wireless microphones, LED walls, projectors, lighting, video conferencing for hybrid events, and a dedicated technical team to ensure flawless execution.",
  },
  {
    question: "5. Do you handle delegate registration and guest management for conferences?",
    answer:
      "We manage complete guest and delegate handling, including online and on-site registration, RSVP management, QR or barcode check-in systems, badge printing, delegate kits, seating assistance, and help desks for corporate conferences and seminars.",
  },
  {
    question: "6. Can you manage speakers, panelists, and VIP guests for corporate events?",
    answer:
      "Yes. We coordinate speaker schedules, presentation handling, green room setup, stage movement, VIP hospitality, airport transfers, hotel coordination, and on-ground support to ensure a smooth experience for all speakers and senior executives.",
  },
  {
    question: "7. Do you offer branding and printing solutions for corporate conferences?",
    answer:
      "We provide complete corporate branding and printing services, including stage backdrops, standees, banners, welcome boards, agenda cards, session branding, certificates, trophies, media walls, and event signage aligned with your brand identity.",
  },
  {
    question: "8. Do you organize hybrid and virtual conferences in Delhi NCR?",
    answer:
      "Yes. We organize virtual and hybrid conferences with live streaming, video conferencing integration, technical support, speaker coordination, and digital engagement tools, making it easy to connect physical and online audiences.",
  },
  {
    question: "9. How much does it cost to organize a conference or seminar in Delhi NCR?",
    answer:
      "The cost of conference and seminar event management depends on factors like attendee count, venue type, stage and branding size, AV requirements, food and hospitality, event duration, and photography or videography needs. We offer flexible and customized packages.",
  },
  {
    question: "10. Why should companies choose Event-Management-Delhi.com for conference planning?",
    answer:
      "Companies choose Event-Management-Delhi.com for our structured planning, experienced corporate event team, reliable vendors, transparent pricing, and strong execution across Delhi NCR. We understand corporate standards and deliver professionally managed conferences and seminars.",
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
      name: "Conference Seminar Event Management Company",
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
export default function ConferencePage() {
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
      <ConferenceClient faqs={faqs} />
    </>
  );
}