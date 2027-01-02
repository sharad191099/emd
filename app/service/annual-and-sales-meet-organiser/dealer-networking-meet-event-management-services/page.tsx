import type { Metadata } from "next";
import DealerNetworkingClient from "./DealerNetworkingClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/annual-and-sales-meet-organiser/dealer-networking-meet-event-management-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Dealer Networking Meet Event Management Services | EMD",
  description:
    "Professional dealer networking meet event management services in Delhi NCR, including planning, venue setup, branding, coordination, and on-ground execution.",
  keywords: [
    "dealer networking meet event management services",
    "dealer meet event management company Delhi NCR",
    "distributor and dealer meet planning",
    "dealer engagement events",
    "corporate dealer conference management",
    "dealer relationship events",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Dealer Networking Meet Event Management Services | EMD",
    description:
      "Professional dealer networking meet event management services in Delhi NCR, including planning, venue setup, branding, coordination, and on-ground execution.",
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
    title: "Dealer Networking Meet Event Management Services | EMD",
    description:
      "Professional dealer networking meet event management services in Delhi NCR, including planning, venue setup, branding, coordination, and on-ground execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "What are Dealer Networking Meet Event Management Services?",
    answer:
      "Dealer Networking Meet Event Management Services are comprehensive professional solutions that handle the planning, coordination, and execution of dealer meetings, distributor conferences, and channel partner events from start to finish, ensuring they strengthen business relationships and deliver a premium brand experience.",
  },
  {
    question: "Why should I hire a professional Corporate Meetup Event Management Company?",
    answer:
      "Hiring a professional Corporate Meetup Event Management Company saves time, protects your brand image, and ensures seamless execution of details like guest flow, ambience, AV support, and networking coordination, resulting in successful business relationships and lead generation.",
  },
  {
    question: "What services are included in your Sports Tournament Setup & Management Services?",
    answer:
      "Our Sports Tournament Setup & Management Services include full planning, venue booking, ground marking, sports equipment coordination, referee management, fixture scheduling, scorekeeping, branding, safety planning, and on-ground team coordination for corporate sports days, school tournaments, and community leagues.",
  },
  {
    question: "What does Team Coordination Services for Sports Events involve?",
    answer:
      "Team Coordination Services for Sports Events involves end-to-end management of team registration, fixture communication, reporting desk setup, kit distribution, referee coordination, match readiness tracking, and on-ground discipline to ensure smooth, professional tournament operations.",
  },
  {
    question: "Why is expert Sports Event Venue Management crucial for tournaments?",
    answer:
      "Expert Sports Event Venue Management is crucial because sports venues have unique operational challenges like field setup, safety zoning, crowd control, equipment logistics, and compliance requirements that require professional handling to ensure events start on time and run safely.",
  },
  {
    question: "What types of Dealer Meets does your event management company handle?",
    answer:
      "Our event management company handles all types of dealer meets including annual dealer conferences, regional distributor meets, product launch networking events, dealer awards nights, scheme announcement meetings, and multi-city dealer networking meets with consistent branding.",
  },
  {
    question: "How do your Annual Sales Conference Event Management Services ensure success?",
    answer:
      "Our Annual Sales Conference Event Management Services ensure success through strategic planning, premium venue sourcing, professional stage and AV setup, tight agenda control, motivational award segments, seamless hospitality, and complete on-ground staffing for a powerful, business-driven conference experience.",
  },
  {
    question: "What industries do you serve with Dealer Networking Meet Event Management?",
    answer:
      "We serve multiple industries including FMCG, automotive, electronics, building materials, pharmaceuticals, manufacturing, IT distribution, real estate channel partners, and consumer durable brands with our specialized Dealer Networking Meet Event Management Services.",
  },
  {
    question: "Do you provide Sports Event Management Services outside Delhi NCR?",
    answer:
      "Yes, we provide Sports Tournament Setup & Management, Team Coordination Services, and Sports Event Venue Management across Delhi NCR and can support events throughout India depending on the scale, logistics, and specific requirements of your sports tournament or corporate sports day.",
  },
  {
    question: "What makes your Corporate Meetup Event Management different from other vendors?",
    answer:
      "Our Corporate Meetup Event Management stands out through our structured event journey approach, corporate-grade branding, professional AV support, disciplined guest management, and dedicated coordination—focusing on business outcomes rather than just logistical arrangements for meetings in Delhi, Noida, and Gurgaon.",
  },
];

/* ============================================================
   JSON-LD SCHEMAS
   ============================================================ */

// 1. BreadcrumbList
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Service", item: `${siteUrl}/service` },
    {
      "@type": "ListItem",
      position: 3,
      name: "Annual And Sales Meet Organiser",
      item: `${siteUrl}/service/annual-and-sales-meet-organiser`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Dealer Networking Meet Event Management Services",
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
  name: "Annual & Sales Meet Organiser",
  description:
    "Complete annual meet and sales meet event management services in Delhi NCR for corporate gatherings and business events.",
  serviceType: "Annual & Sales Meet Organiser",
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
export default function DealerNetworkingPage() {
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
      <DealerNetworkingClient faqs={faqs} />
    </>
  );
}