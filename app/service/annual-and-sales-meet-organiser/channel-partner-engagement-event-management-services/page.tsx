import type { Metadata } from "next";
import ChannelPartnerClient from "./ChannelPartnerClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/annual-and-sales-meet-organiser/channel-partner-engagement-event-management-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Channel Partner Engagement Event Management Services | EMD",
  description:
    "Professional channel partner engagement event management services in Delhi NCR, covering planning, venue setup, branding, coordination, and on-ground execution.",
  keywords: [
    "channel partner engagement event management services",
    "channel partner event management company Delhi NCR",
    "partner engagement programs",
    "dealer meet event management",
    "distributor meet planning services",
    "channel partner conference management",
    "corporate partner events",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Channel Partner Engagement Event Management Services | EMD",
    description:
      "Professional channel partner engagement event management services in Delhi NCR, covering planning, venue setup, branding, coordination, and on-ground execution.",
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
    title: "Channel Partner Engagement Event Management Services | EMD",
    description:
      "Professional channel partner engagement event management services in Delhi NCR, covering planning, venue setup, branding, coordination, and on-ground execution.",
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
      "Dealer Networking Meet Event Management Services involve complete planning and execution of professional dealer meets, including venue selection, branding, AV setup, registration, hospitality, stage management, engagement activities, awards, and on-ground coordination to strengthen dealer relationships and sales alignment.",
  },
  {
    question: "Why should brands organize dealer networking meets?",
    answer:
      "Dealer networking meets help brands build stronger dealer relationships, communicate sales strategies, launch schemes or products, reward performance, collect market feedback, and improve loyalty across their distribution and channel partner network.",
  },
  {
    question: "What types of dealer networking events do you manage?",
    answer:
      "We manage annual dealer networking meets, regional dealer conferences, distributor meets, channel partner meetings, incentive and scheme launches, product launch plus dealer meets, dealer awards nights, onboarding meets, and multi-city dealer networking events.",
  },
  {
    question: "Do you provide end-to-end dealer meet event management?",
    answer:
      "Yes. Our Dealer Networking Meet Event Management Services are end-to-end, covering planning, budgeting, venue booking, permissions, registration, stage and branding, AV setup, hospitality, staffing, entertainment, awards, and post-event closure.",
  },
  {
    question: "Can you manage dealer networking meets across multiple cities?",
    answer:
      "Absolutely. We specialize in multi-city dealer networking meet management with consistent branding, standardized execution, central planning, and local coordination across Delhi NCR and PAN India locations.",
  },
  {
    question: "Do you help with venue selection for dealer networking events?",
    answer:
      "Yes. We shortlist and manage hotels, banquets, resorts, conference halls, and premium venues based on dealer profile, city, accessibility, budget, and event format. Venue coordination and permissions are included.",
  },
  {
    question: "Is stage setup, branding, and AV included in dealer meet management?",
    answer:
      "Yes. Our Dealer Networking Meet Event Management Services include stage setup, backdrop branding, LED screens or projectors, podium branding, sound systems, lighting, mic management, and complete technical supervision.",
  },
  {
    question: "Do you handle dealer registration, welcome desks, and hospitality?",
    answer:
      "Yes. We manage professional registration desks, badge and kit distribution, VIP handling, hospitality desks, food coordination, hotel stays (if required), transport support, and on-ground guest assistance.",
  },
  {
    question: "Can you organize awards, recognition, and entertainment for dealer meets?",
    answer:
      "Yes. We plan and execute dealer award ceremonies, trophies, certificates, award graphics, anchor coordination, and optional entertainment such as live bands, cultural acts, DJs, or themed networking dinners—aligned with corporate standards.",
  },
  {
    question: "Which locations do you serve for Dealer Networking Meet Event Management Services?",
    answer:
      "We offer Dealer Networking Meet Event Management Services across Delhi, Noida, Gurgaon, Faridabad, Ghaziabad, Greater Noida, and the entire Delhi NCR region. PAN India execution is available based on event scale and requirements.",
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
      name: "Channel Partner Engagement Event Management Services",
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
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

/* ============================================================
   PAGE COMPONENT
   ============================================================ */
export default function ChannelPartnerPage() {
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
      <ChannelPartnerClient faqs={faqs} />
    </>
  );
}