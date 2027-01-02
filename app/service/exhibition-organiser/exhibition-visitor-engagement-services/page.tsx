import type { Metadata } from "next";
import ExhibitionVisitorClient from "./ExhibitionVisitorClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/exhibition-organiser/exhibition-visitor-engagement-services`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Visitor Engagement Services for Exhibitions | EMD",
  description:
    "Professional visitor engagement services for exhibitions in Delhi NCR. Boost footfall, stall interaction, lead capture, demos, promoters, games, and brand experiences.",
  keywords: [
    "visitor engagement services for exhibitions",
    "exhibition visitor engagement Delhi NCR",
    "trade show visitor engagement services",
    "exhibition booth engagement services",
    "exhibition lead generation services",
    "expo visitor engagement company",
    "exhibition promoters and engagement activities",
    "exhibition interaction services Delhi NCR",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Visitor Engagement Services for Exhibitions | EMD",
    description:
      "Professional visitor engagement services for exhibitions in Delhi NCR. Boost footfall, stall interaction, lead capture, demos, promoters, games, and brand experiences.",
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
    title: "Visitor Engagement Services for Exhibitions | EMD",
    description:
      "Professional visitor engagement services for exhibitions in Delhi NCR. Boost footfall, stall interaction, lead capture, demos, promoters, games, and brand experiences.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What are Visitor Engagement Services for Exhibitions?",
    answer:
      "Visitor Engagement Services for Exhibitions include planned activities, trained staff, interactive experiences, and lead capture systems designed to attract visitors, increase stall interaction, and convert exhibition footfall into qualified business leads.",
  },
  {
    question: "2. Why are Visitor Engagement Services important for exhibitions in Delhi NCR?",
    answer:
      "Exhibitions in Delhi NCR are highly competitive. Visitor Engagement Services help your brand stand out, increase booth footfall, improve visitor retention, and ensure meaningful conversations instead of random walk-ins.",
  },
  {
    question: "3. What types of visitor engagement activities work best at trade shows and expos?",
    answer:
      "Popular exhibition engagement activities include brand promoters, product demos, interactive games, quizzes, lucky draws, QR-based lead capture, sampling counters, photo booths, and live booth presentations—all designed to drive engagement and leads.",
  },
  {
    question: "4. Do Visitor Engagement Services help in lead generation at exhibitions?",
    answer:
      "Yes. Professional Visitor Engagement Services for Exhibitions focus strongly on lead generation using QR codes, digital forms, badge scanning, structured data capture, and visitor qualification for effective post-event follow-ups.",
  },
  {
    question: "5. Can you provide trained promoters and brand ambassadors for exhibition booths?",
    answer:
      "Absolutely. We provide trained exhibition promoters and brand ambassadors in Delhi NCR who are well-groomed, bilingual (Hindi/English), product-briefed, and experienced in visitor interaction and lead collection.",
  },
  {
    question: "6. Are Visitor Engagement Services suitable for small exhibition stalls?",
    answer:
      "Yes. Visitor Engagement Services can be customized for small stalls, corner booths, and large island stalls. Even compact exhibition booths can generate strong engagement with the right activity mix and lead capture strategy.",
  },
  {
    question: "7. Do you manage product demos and live presentations at exhibitions?",
    answer:
      "Yes. We manage live product demos, presentations, and booth sessions, including mic setup, crowd handling, scheduling, presenter support, and Q&A coordination—while following exhibition hall rules.",
  },
  {
    question: "8. Can Visitor Engagement Services be customized for different industries?",
    answer:
      "Yes. Our Exhibition Visitor Engagement Services are tailored for B2B, D2C, FMCG, industrial, tech, education, healthcare, startup, and corporate brands, based on goals, audience type, and booth size.",
  },
  {
    question: "9. Which locations do you cover for exhibition visitor engagement in Delhi NCR?",
    answer:
      "We provide Visitor Engagement Services for Exhibitions across Delhi, Noida, Gurgaon, Greater Noida, Faridabad, Ghaziabad, Pragati Maidan, Expo Mart, hotels, convention centers, and corporate exhibition venues.",
  },
  {
    question: "10. How do Visitor Engagement Services improve ROI at exhibitions?",
    answer:
      "By increasing footfall quality, encouraging meaningful interaction, capturing structured leads, managing crowd flow, and creating memorable brand experiences, Visitor Engagement Services ensure your exhibition investment delivers measurable business results.",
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
      name: "Exhibition Visitor Engagement Services",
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
export default function ExhibitionVisitorPage() {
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
      <ExhibitionVisitorClient faqs={faqs} />
    </>
  );
}