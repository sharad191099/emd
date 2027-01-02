import type { Metadata } from "next";
import ExhibitionStallClient from "./ExhibitionStallClient";

const siteUrl = "https://www.event-management-delhi.com";
const pageUrl = `${siteUrl}/service/exhibition-organiser/exhibition-stall-design-and-setup`;

/* ============================================================
   METADATA
   ============================================================ */
export const metadata: Metadata = {
  title: "Exhibition Stall Design & Setup Services | EMD",
  description:
    "Professional exhibition stall design and setup services in Delhi NCR. Custom 3D design, fabrication, branding, lighting, installation, and dismantling.",
  keywords: [
    "exhibition stall design services",
    "exhibition stall setup services",
    "exhibition stall design & setup services",
    "exhibition stall design services in Delhi NCR",
    "exhibition stall designer in Delhi NCR",
    "exhibition booth design services",
    "exhibition stall fabrication services",
    "custom exhibition stall design",
    "3D exhibition stall design",
    "trade show stall design",
  ],
  authors: [{ name: "Event Management Delhi" }],
  robots: { index: true, follow: true },
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    title: "Exhibition Stall Design & Setup Services | EMD",
    description:
      "Professional exhibition stall design and setup services in Delhi NCR. Custom 3D design, fabrication, branding, lighting, installation, and dismantling.",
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
    title: "Exhibition Stall Design & Setup Services | EMD",
    description:
      "Professional exhibition stall design and setup services in Delhi NCR. Custom 3D design, fabrication, branding, lighting, installation, and dismantling.",
    images: [`${siteUrl}/assets/img/event-management-delhi-com.jpg`],
  },
};

/* ============================================================
   FAQ DATA (shared between schema and client)
   ============================================================ */
const faqs = [
  {
    question: "1. What does an exhibition stall design and setup service include?",
    answer:
      "Exhibition stall design and setup services include concept planning, 2D and 3D stall design, fabrication, branding and printing, lighting, electrical setup, furniture, on-site installation, dismantling, and post-event cleanup. Everything is managed end to end.",
  },
  {
    question: "2. Do you provide custom exhibition stall designs?",
    answer:
      "Yes. We create fully custom exhibition stall designs based on your brand identity, stall size, exhibition guidelines, and marketing objectives. Each design is planned to maximize visibility, visitor movement, and engagement.",
  },
  {
    question: "3. Do you offer both octanorm and wooden exhibition stalls?",
    answer:
      "Yes. We design and build octanorm stalls, custom wooden stalls, modular stalls, and hybrid stalls. We help you choose the right option based on budget, space, and branding requirements.",
  },
  {
    question: "4. Can you handle stall fabrication and installation in a short setup window?",
    answer:
      "Yes. Our experienced on-ground team is trained to work within strict exhibition timelines. We ensure timely delivery, fast installation, and smooth handover before the exhibition opens.",
  },
  {
    question: "5. Do you manage exhibition stall branding and printing?",
    answer:
      "Yes. We handle complete stall branding, including fascia branding, backdrops, vinyl pasting, sunboard panels, LED logos, 3D signage, posters, banners, and digital screen branding as per your brand guidelines.",
  },
  {
    question: "6. Do you provide lighting and electrical setup for exhibition stalls?",
    answer:
      "Yes. We manage all electrical and lighting requirements, including spotlights, backlit panels, LED strips, ambient lighting, power points, and safe cable management as per venue rules.",
  },
  {
    question: "7. Can you design stalls for different stall types like island or corner stalls?",
    answer:
      "Yes. We design and execute island stalls, corner stalls, peninsula stalls, inline stalls, and double-decker stalls (subject to venue approval) to suit your exhibition layout and traffic flow.",
  },
  {
    question: "8. Which industries do you work with for exhibition stalls?",
    answer:
      "We work with IT, FMCG, automotive, real estate, healthcare, education, manufacturing, fashion, lifestyle, food & beverage, startups, and D2C brands across trade shows, expos, and corporate exhibitions.",
  },
  {
    question: "9. Do you provide exhibition stall services across Delhi NCR?",
    answer:
      "Yes. We provide exhibition stall design and setup services in Delhi, Noida, Gurgaon, Greater Noida, Faridabad, and Ghaziabad. PAN India execution is also available based on project scope.",
  },
  {
    question: "10. How much does an exhibition stall design and setup cost?",
    answer:
      "The cost depends on stall size, stall type, design complexity, branding level, lighting, furniture, AV requirements, and venue regulations. We offer budget-friendly as well as premium stall solutions with transparent pricing.",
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
      name: "Exhibition Stall Design And Setup",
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
export default function ExhibitionStallPage() {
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
      <ExhibitionStallClient faqs={faqs} />
    </>
  );
}