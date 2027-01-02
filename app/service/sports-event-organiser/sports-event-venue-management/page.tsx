import type { Metadata } from "next";
import SportsVenueClient from "./SportsVenueClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/sports-event-organiser/sports-event-venue-management`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Sports Event Venue Management Services | EMD",
  description:
    "Professional sports event venue management services in Delhi NCR. We manage venue planning, permissions, layout zoning, field readiness, equipment setup, crowd flow, security, power, hygiene, branding, and on-ground venue operations for sports events of all sizes.",
  keywords: [
    "sports event venue management services",
    "sports venue management company Delhi NCR",
    "sports event venue operations",
    "stadium and sports ground management services",
    "sports event venue planning and execution",
    "corporate sports venue management",
    "school and college sports venue management",
    "sports tournament venue coordination",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Sports Event Venue Management Services | EMD",
    description:
      "Professional sports event venue management services in Delhi NCR. We manage venue planning, permissions, layout zoning, field readiness, equipment setup, crowd flow, security, power, hygiene, branding, and on-ground venue operations for sports events of all sizes.",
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
    title: "Sports Event Venue Management Services | EMD",
    description:
      "Professional sports event venue management services in Delhi NCR. We manage venue planning, permissions, layout zoning, field readiness, equipment setup, crowd flow, security, power, hygiene, branding, and on-ground venue operations for sports events of all sizes.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What are Sports Event Venue Management Services?",
    answer:
      "Sports Event Venue Management Services involve complete operational control of the sports venue, including planning, permissions, layout zoning, ground readiness, access control, safety, equipment coordination, crowd flow, vendor management, and on-ground supervision to ensure sports events run smoothly and on time.",
  },
  {
    question: "2. Why is professional venue management important for sports events?",
    answer:
      "Sports venues have complex operational needs such as player movement, spectator flow, safety zones, field readiness, referee coordination, and emergency planning. Professional Sports Event Venue Management Services ensure disciplined operations, reduce risks, prevent delays, and maintain a structured, big-event experience.",
  },
  {
    question: "3. What types of sports events require venue management services?",
    answer:
      "Sports Event Venue Management Services are ideal for corporate sports days, school and college sports meets, cricket and football tournaments, badminton and basketball competitions, athletics meets, marathons, RWAs sports events, district-level championships, and multi-sport festivals.",
  },
  {
    question: "4. Do you help with sports venue booking and permissions?",
    answer:
      "Yes. Our Sports Event Venue Management Services include venue shortlisting, ground booking, coordination with venue authorities, handling permissions, compliance checks, setup timelines, vendor access approvals, and adherence to venue rules.",
  },
  {
    question: "5. How do you manage crowd flow, entry, and parking at sports venues?",
    answer:
      "We design structured entry and exit plans, segregated access for players and spectators, parking flow management, security checkpoints, wristband or badge systems, and clear signage to keep the venue safe, organised, and congestion-free.",
  },
  {
    question: "6. Is ground preparation and field readiness included?",
    answer:
      "Yes. Our Sports Event Venue Management Services cover ground cleaning, line marking, boundary setup, goalposts or nets installation, bench and dugout zones, technical table placement, and smooth transitions between matches to avoid delays.",
  },
  {
    question: "7. Do you manage sports equipment and vendor coordination?",
    answer:
      "Absolutely. We coordinate with sports equipment vendors to ensure timely delivery, correct setup, safety checks, backup availability, and proper placement of equipment such as cricket kits, football goals, nets, scoreboards, podiums, medals, and trophies.",
  },
  {
    question: "8. How do you ensure safety and emergency preparedness at sports venues?",
    answer:
      "We handle security coordination, barricading, crowd control, emergency exit mapping, first-aid desk setup, ambulance coordination (if required), risk assessment of surfaces and electrical points, and clear emergency response planning.",
  },
  {
    question: "9. Can you manage spectator seating and sponsor branding at the venue?",
    answer:
      "Yes. Our Sports Event Venue Management Services include seating layout planning, spectator zoning, directional signage, sponsor branding placement, media zones, photo backdrops, award areas, and sponsor visibility while complying with venue guidelines.",
  },
  {
    question: "10. Which locations do you serve for Sports Event Venue Management Services?",
    answer:
      "We provide Sports Event Venue Management Services across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, Greater Noida, and the entire Delhi NCR region. Outstation venue management support is available depending on event size and logistics.",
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
      name: "Sports Event Venue Management",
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
export default function SportsVenuePage() {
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
      <SportsVenueClient faqs={faqs} />
    </>
  );
}