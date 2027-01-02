import type { Metadata } from "next";
import SportsTournamentClient from "./SportsTournamentClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/sports-event-organiser/sports-tournament-setup`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Sports Tournament Setup & Management Services | EMD",
  description:
    "Professional sports tournament setup and management services in Delhi NCR. We manage corporate sports events, leagues, inter-company tournaments, grounds, equipment, officials, branding, and end-to-end execution.",
  keywords: [
    "sports tournament management services",
    "sports event management company Delhi NCR",
    "corporate sports tournament organiser",
    "inter company sports event planner",
    "sports league management Delhi",
    "sports tournament setup company Noida",
    "Gurgaon sports event management",
    "professional sports event organiser",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Sports Tournament Setup & Management Services | EMD",
    description:
      "Professional sports tournament setup and management services in Delhi NCR. We manage corporate sports events, leagues, inter-company tournaments, grounds, equipment, officials, branding, and end-to-end execution.",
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
    title: "Sports Tournament Setup & Management Services | EMD",
    description:
      "Professional sports tournament setup and management services in Delhi NCR. We manage corporate sports events, leagues, inter-company tournaments, grounds, equipment, officials, branding, and end-to-end execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What are Sports Tournament Setup & Management Services?",
    answer:
      "Sports Tournament Setup & Management Services include complete planning, execution, and on-ground control of sports tournaments. This covers tournament planning, venue booking, ground setup, sports equipment, referees, scoring, branding, safety arrangements, and final result management.",
  },
  {
    question: "2. Which types of sports tournaments do you organize?",
    answer:
      "We organize cricket tournaments, football and futsal leagues, badminton competitions, basketball and volleyball tournaments, athletics meets, school sports days, corporate sports fests, and community sports leagues across Delhi NCR.",
  },
  {
    question: "3. Do you provide end-to-end sports tournament management?",
    answer:
      "Yes. We provide full end-to-end sports tournament management services—from pre-event planning and approvals to match execution, staffing, officiating, score management, branding, and event closure.",
  },
  {
    question: "4. Do you arrange sports venues and ground bookings?",
    answer:
      "Yes. We handle sports venue booking, ground coordination, permissions, security planning, parking management, and movement flow for players and spectators as part of our tournament setup services.",
  },
  {
    question: "5. Do you provide referees, umpires, and match officials?",
    answer:
      "Yes. We arrange trained referees, umpires, scorers, timekeepers, and tournament officials to ensure fair play, rule compliance, and smooth match operations.",
  },
  {
    question: "6. How do you manage fixtures, scoring, and results?",
    answer:
      "We manage match fixtures, team registrations, scorekeeping, points tables, live result tracking (manual or digital), and final standings to keep the tournament organized and on schedule.",
  },
  {
    question: "7. Is sports equipment and ground setup included?",
    answer:
      "Yes. We provide complete sports equipment, field marking, boundary setup, team areas, referee zones, warm-up areas, and backup inventory for uninterrupted gameplay.",
  },
  {
    question: "8. Do you offer branding and event production for sports tournaments?",
    answer:
      "Yes. Our services include sports event branding such as welcome gates, sponsor backdrops, team area branding, signage, media walls, trophy table setup, and announcement zones.",
  },
  {
    question: "9. Which locations do you serve for sports tournament management?",
    answer:
      "We offer Sports Tournament Setup & Management Services across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, Greater Noida, and the entire Delhi NCR region.",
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
      name: "Sports Event Organiser",
      item: `${siteUrl}/service/sports-event-organiser`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Sports Tournament Setup",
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
  name: "Sports Event Organiser",
  description:
    "Professional sports event organiser services in Delhi NCR for tournaments, leagues, corporate sports events, and large-scale sporting events.",
  serviceType: "Sports Event Organiser",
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
export default function SportsTournamentPage() {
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
      <SportsTournamentClient faqs={faqs} />
    </>
  );
}