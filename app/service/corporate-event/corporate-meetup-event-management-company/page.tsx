import type { Metadata } from "next";
import CorporateMeetupClient from "./CorporateMeetupClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event/corporate-meetup-event-management-company`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Corporate Meetup Event Management Company | EMD",
  description:
    "Professional corporate meetup event management company in Delhi NCR. We plan leadership meetups, networking events, client meetups, venues, AV, branding & execution.",
  keywords: [
    "corporate meetup event management company",
    "corporate meetup organiser Delhi NCR",
    "business meetup planner Delhi",
    "corporate networking event management",
    "corporate meetup planner Noida",
    "Gurgaon corporate meetup company",
    "corporate gathering event management",
    "professional corporate meetup organiser",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Corporate Meetup Event Management Company | EMD",
    description:
      "Professional corporate meetup event management company in Delhi NCR. We plan leadership meetups, networking events, client meetups, venues, AV, branding & execution.",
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
    title: "Corporate Meetup Event Management Company | EMD",
    description:
      "Professional corporate meetup event management company in Delhi NCR. We plan leadership meetups, networking events, client meetups, venues, AV, branding & execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What does a Corporate Meetup Event Management Company do?",
    answer:
      "A Corporate Meetup Event Management Company plans and executes end-to-end corporate meetups, including venue selection, event planning, stage and AV setup, branding, guest management, hospitality, engagement activities, and complete on-ground coordination to ensure a smooth and professional meetup experience.",
  },
  {
    question: "2. Do you manage corporate meetups of all sizes in Delhi NCR?",
    answer:
      "Yes. We manage corporate meetups of all scales in Delhi NCR—from small leadership and CXO meetups with 20-30 guests to large corporate networking meetups with 300+ attendees across Delhi, Noida, Gurgaon, Faridabad, and Ghaziabad.",
  },
  {
    question: "3. What types of corporate meetups do you organize?",
    answer:
      "As a full-service Corporate Meetup Event Management Company, we organize leadership meetups, CXO roundtables, startup networking events, client meet-and-greet programs, internal team meetups, brand community meetups, and corporate relationship-building events.",
  },
  {
    question:
      "4. Can you help with venue selection for corporate meetups in Delhi, Noida, and Gurgaon?",
    answer:
      "Absolutely. We assist with venue selection based on guest profile, budget, and meetup format. Our team recommends hotels, banquet halls, cafés, lounges, coworking spaces, rooftops, auditoriums, and corporate office venues across Delhi NCR.",
  },
  {
    question: "5. Do you provide complete branding and setup for corporate meetups?",
    answer:
      "Yes. We handle all corporate meetup branding, including backdrops, standees, logo walls, signage, seating layout, stage or podium setup, lighting, and brand-aligned décor to ensure the meetup looks professional and consistent with your brand identity.",
  },
  {
    question:
      "6. Is audio and technical support included in corporate meetup management?",
    answer:
      "Yes. Our corporate meetup event management services include microphones, speakers, sound systems, basic AV support, presentation setup, and on-site technical staff to ensure clear communication and smooth event flow.",
  },
  {
    question: "7. Can you manage guest registration and hospitality for meetups?",
    answer:
      "Yes. We provide full guest management services such as RSVP coordination, welcome desk setup, badge distribution, seating assistance, VIP handling, refreshments coordination, and dedicated on-ground event managers.",
  },
  {
    question: "8. Do you offer engagement activities for corporate meetups?",
    answer:
      "We do. Depending on the meetup objective, we can arrange professional emcees, networking activities, panel discussions, Q&A sessions, icebreakers, giveaways, photo booths, and light entertainment to increase interaction and engagement.",
  },
  {
    question:
      "9. How much does it cost to hire a Corporate Meetup Event Management Company?",
    answer:
      "The cost of corporate meetup management depends on factors like the number of guests, venue type, food package, branding requirements, AV setup, photography, manpower, and event duration. We create customized packages based on your budget and event goals.",
  },
  {
    question:
      "10. Why should I hire a professional Corporate Meetup Event Management Company?",
    answer:
      "Hiring a professional Corporate Meetup Event Management Company ensures stress-free planning, brand-focused execution, smooth coordination, time management, and a polished experience for guests—allowing you to focus on networking and business objectives instead of logistics.",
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
      name: "Corporate Meetup Event Management Company",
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
export default function CorporateMeetupPage() {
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
      <CorporateMeetupClient faqs={faqs} />
    </>
  );
}