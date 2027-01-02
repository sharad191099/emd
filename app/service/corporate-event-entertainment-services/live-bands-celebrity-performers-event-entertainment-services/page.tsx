import type { Metadata } from "next";
import LiveBandsClient from "./LiveBandsClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/corporate-event-entertainment-services/live-bands-celebrity-performers-event-entertainment-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Live Bands & Celebrity Performers Services for Event Entertainment",
  description:
    "Professional live band and celebrity performer booking services for corporate events, brand launches, concerts, weddings, and public shows. End-to-end event entertainment management across India.",
  keywords: [
    "live band booking services",
    "celebrity performer booking",
    "event entertainment services",
    "live bands for corporate events",
    "celebrity appearance management",
    "concert management services",
    "celebrity night organiser",
    "live music for events",
    "artist management company India",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Live Bands & Celebrity Performers Services for Event Entertainment",
    description:
      "Professional live band and celebrity performer booking services for corporate events, brand launches, concerts, weddings, and public shows. End-to-end event entertainment management across India.",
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
    title: "Live Bands & Celebrity Performers Services for Event Entertainment",
    description:
      "Professional live band and celebrity performer booking services for corporate events, brand launches, concerts, weddings, and public shows. End-to-end event entertainment management across India.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question:
      "What Live Bands & Celebrity Performers services do you provide under Event Entertainment Services?",
    answer:
      "We provide end-to-end Live Bands & Celebrity Performers services as part of our professional Event Entertainment Services. This includes artist shortlisting, booking, contract management, technical coordination, travel and hospitality, stage production, on-ground artist handling, and complete show execution. Clients get a single, accountable partner for the entire entertainment experience.",
  },
  {
    question:
      "Do you offer complete live band booking and management services for events?",
    answer:
      "Yes. We specialise in professional live band booking and management services for corporate events, weddings, festivals, college fests, and public concerts. From selecting the right genre and band to managing sound, stage, rehearsals, and performance flow, we handle everything under our Live Bands & Celebrity Performers services.",
  },
  {
    question:
      "Can you arrange celebrity performers for corporate and private events?",
    answer:
      "Absolutely. We provide celebrity performer booking and management services for corporate events, award nights, product launches, dealer meets, private parties, and public shows. Our team manages celebrity coordination discreetly and professionally to ensure smooth execution and high-impact event entertainment.",
  },
  {
    question:
      "How do you select the right live band or celebrity performer for an event?",
    answer:
      "We choose artists based on event objectives, audience demographics, brand positioning, venue type, and budget. Our curated approach ensures that every Live Band or Celebrity Performer aligns with your event's purpose and enhances the overall Event Entertainment Services experience.",
  },
  {
    question:
      "Do you manage technical production for live bands and celebrity performances?",
    answer:
      "Yes. Our Live Bands & Celebrity Performers services are backed by full technical and production support. We manage professional sound systems, lighting design, LED screens, stage setup, backline equipment, power planning, rehearsals, and live show cues to deliver flawless performances.",
  },
  {
    question:
      "Are your Live Bands & Celebrity Performers services suitable for corporate events?",
    answer:
      "Yes. We design corporate-friendly live band and celebrity entertainment solutions that maintain professionalism while creating excitement. Our services are ideal for annual corporate parties, employee engagement events, leadership conferences, brand anniversaries, and corporate offsites.",
  },
  {
    question:
      "Do you provide artist management and backstage coordination during events?",
    answer:
      "We offer complete on-ground artist management and backstage coordination services. This includes artist arrival planning, dressing rooms, hospitality, security coordination, performance timing, green-room management, and artist departures—ensuring a smooth and stress-free experience for clients and performers.",
  },
  {
    question: "Can you manage large-scale live concerts and celebrity nights?",
    answer:
      "Yes. We provide full-scale live concert and celebrity night management services including show planning, crowd coordination, security integration, technical execution, sponsor branding, and backstage operations. These services are ideal for college festivals, public events, city celebrations, and ticketed concerts.",
  },
  {
    question:
      "In which locations do you provide Live Bands & Celebrity Performers services?",
    answer:
      "We are based in Delhi NCR and deliver Live Bands & Celebrity Performers services across India, including Delhi, Noida, Gurgaon, Mumbai, Bangalore, Pune, Hyderabad, Jaipur, Chandigarh, and other major cities. Clients benefit from centralized planning and consistent execution quality nationwide.",
  },
  {
    question:
      "Why choose event-management-delhi.com for Live Bands & Celebrity Performers services?",
    answer:
      "Clients choose us for our verified artist network, transparent pricing, strong production capabilities, professional artist handling, and complete ownership of execution. Our Event Entertainment Services are built on reliability, creativity, and accountability—ensuring every live performance or celebrity appearance adds real value to your event.",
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
      name: "Live Bands Celebrity Performers Event Entertainment Services",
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
export default function LiveBandsPage() {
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
      <LiveBandsClient faqs={faqs} />
    </>
  );
}