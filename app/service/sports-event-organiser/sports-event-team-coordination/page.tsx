import type { Metadata } from "next";
import SportsTeamCoordinationClient from "./SportsTeamCoordinationClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/sports-event-organiser/sports-event-team-coordination`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Team Coordination Services for Sports Events | EMD",
  description:
    "Professional team coordination services for sports events in Delhi NCR. We manage team registrations, match schedules, player coordination, officials, logistics, communication flow, and on-ground execution.",
  keywords: [
    "team coordination services for sports events",
    "sports team management services Delhi NCR",
    "sports event team coordination company",
    "player and team coordination for tournaments",
    "sports logistics and coordination services",
    "corporate sports team management",
    "professional sports event coordination",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Team Coordination Services for Sports Events | EMD",
    description:
      "Professional team coordination services for sports events in Delhi NCR. We manage team registrations, match schedules, player coordination, officials, logistics, communication flow, and on-ground execution.",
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
    title: "Team Coordination Services for Sports Events | EMD",
    description:
      "Professional team coordination services for sports events in Delhi NCR. We manage team registrations, match schedules, player coordination, officials, logistics, communication flow, and on-ground execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What are Team Coordination Services for Sports Events?",
    answer:
      "Team Coordination Services for Sports Events involve managing team communication, reporting systems, movement control, match readiness, and on-ground coordination so sports events run on time, stay disciplined, and operate smoothly from start to finish.",
  },
  {
    question: "2. What types of sports events require team coordination services?",
    answer:
      "Team Coordination Services for Sports Events are ideal for corporate sports days, school and college tournaments, inter-school championships, employee league matches, sports festivals, marathons, and multi-team or multi-venue sports events.",
  },
  {
    question: "3. Do you provide dedicated coordinators for teams and officials?",
    answer:
      "Yes. Our Team Coordination Services for Sports Events include dedicated on-ground coordinators who act as a single point of contact for teams, referees, scorers, and venue staff to ensure clear communication and controlled execution.",
  },
  {
    question: "4. How do you manage team reporting and check-in on match day?",
    answer:
      "We set up structured reporting desks, team check-in systems, verification lists, and reporting timelines to ensure teams arrive on time, move correctly, and do not disrupt match flow.",
  },
  {
    question: "5. Can you handle fixtures, scheduling, and last-minute changes?",
    answer:
      "Yes. Our Team Coordination Services for Sports Events include fixture communication, real-time schedule updates, buffer planning, and quick coordination for delays, overruns, substitutions, or match sequence changes.",
  },
  {
    question: "6. Do you coordinate team movement, warm-up zones, and ground access?",
    answer:
      "Absolutely. We manage team movement from reporting areas to warm-up zones and playing grounds, ensuring matches start on schedule and the venue remains organised and congestion-free.",
  },
  {
    question: "7. Is kit, jersey, and bib distribution included in team coordination?",
    answer:
      "Yes. We coordinate team-wise kit, jersey, and bib distribution using tracking systems to avoid confusion, mismatches, or disputes—especially useful for corporate sports events and tournaments.",
  },
  {
    question: "8. How do you coordinate between teams and referees or officials?",
    answer:
      "We manage toss reporting, rule briefings, score verification, result submissions, and match transition coordination so teams and officials remain aligned throughout the event.",
  },
  {
    question: "9. Do you provide team coordination services for multi-sport or multi-venue events?",
    answer:
      "Yes. Our Team Coordination Services for Sports Events are designed for scale and include central control desks, sport-wise coordinators, venue-wise reporting plans, and real-time escalation handling.",
  },
  {
    question: "10. Which locations do you cover for team coordination services?",
    answer:
      "We provide Team Coordination Services for Sports Events across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, Greater Noida, and the entire Delhi NCR region. Outstation support is available based on event scale and logistics.",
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
      name: "Sports Event Team Coordination",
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
export default function SportsTeamCoordinationPage() {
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
      <SportsTeamCoordinationClient faqs={faqs} />
    </>
  );
}