import type { Metadata } from "next";
import AnnualConferenceClient from "./AnnualConferenceClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/annual-and-sales-meet-organiser/annual-sales-conference-event-management-services`;

/* ============================================================
   METADATA (Server Component)
   ============================================================ */
export const metadata: Metadata = {
  title: "Annual Sales Conference Event Management Services | EMD",
  description:
    "Professional annual sales conference event management services in Delhi NCR, including planning, venue setup, AV, branding, coordination, and on-ground execution.",
  keywords: [
    "annual sales conference event management services",
    "sales conference event management company Delhi NCR",
    "corporate sales conference planning",
    "sales meet event organizers",
    "sales kickoff conference management",
    "business conference event management",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Annual Sales Conference Event Management Services | EMD",
    description:
      "Professional annual sales conference event management services in Delhi NCR, including planning, venue setup, AV, branding, coordination, and on-ground execution.",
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
    title: "Annual Sales Conference Event Management Services | EMD",
    description:
      "Professional annual sales conference event management services in Delhi NCR, including planning, venue setup, AV, branding, coordination, and on-ground execution.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   JSON-LD SCHEMAS
   ============================================================ */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Service",
      item: `${siteUrl}/service`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Annual And Sales Meet Organiser",
      item: `${siteUrl}/service/annual-and-sales-meet-organiser`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Annual Sales Conference Event Management Services",
      item: pageUrl,
    },
  ],
};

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

/* ============================================================
   PAGE (Server Component)
   ============================================================ */
export default function AnnualConferencePage() {
  const schemas = [
    breadcrumbSchema,
    organizationSchema,
    serviceSchema,
    professionalServiceSchema,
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
      <AnnualConferenceClient />
    </>
  );
}