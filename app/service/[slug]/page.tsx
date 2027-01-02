import { notFound } from "next/navigation";
import type { Metadata } from "next";

import Servicelayout from "@/components/Pagelayout/servicelayout";
import type { ServicePageData } from "@/components/Pagelayout/servicelayout";
import Servicedata from "@/app/data/Servicedata.json";

// WEBSITE URL
const siteUrl = "https://www.event-management-delhi.com";

const pageData = Servicedata as Record<string, ServicePageData>;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(pageData).map((slug) => ({ slug }));
}

export const dynamicParams = false;

/* ============================================================
   GENERATE DYNAMIC METADATA
   ============================================================ */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const data = Object.hasOwn(pageData, slug) ? pageData[slug] : undefined;

  if (!data) {
    notFound();
  }

  const title = data.meta?.title || "Default Page Title";

  const description =
    data.meta?.description ||
    "Hire a professional event management company in Delhi NCR. EMD delivers corporate events, conferences, exhibitions, offsite programs & private celebrations.";

  const keywords =
    data.meta?.keywords || [
      "event management company in Delhi, event planner in Delhi, corporate event organizer Delhi NCR, wedding planner Delhi, event company Delhi NCR, event production services Delhi, conference planner Delhi, event management Delhi",
    ];

  const image = new URL(
    data.meta?.image || data.hero.backgroundImage,
    siteUrl
  ).href;

  const canonical = `${siteUrl}/service/${slug}`;

  return {
    title,
    description,
    keywords,

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },

    alternates: {
      canonical,
    },

    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Event Management Delhi",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/* ============================================================
   SCHEMA BUILDERS
   ============================================================ */

// 1. BreadcrumbList
function buildBreadcrumbSchema(
  breadcrumbs: { label: string; href?: string }[],
  slug: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: crumb.href
        ? `${siteUrl}${crumb.href === "/" ? "" : crumb.href}`
        : `${siteUrl}/service/${slug}`,
    })),
  };
}

// 2. Organization (same across all pages)
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Event Management company",
  url: "https://www.event-management-delhi.com",
  logo: "https://www.event-management-delhi.com/assets/img/logo/event-management-company-in-delhi.webp",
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

// 3. ProfessionalService (same across all pages)
const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Event Management Delhi",
  url: "https://www.event-management-delhi.com/",
  description: "Professional event management services in Delhi NCR.",
  image:
    "https://www.event-management-delhi.com/assets/img/exhibition-organiser.jpg",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Delhi NCR",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi NCR",
    addressCountry: "IN",
  },
};

// 4. Service (per-slug, built from meta data)
function buildServiceSchema(
  slug: string,
  data: ServicePageData
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.meta?.title || "Event Management Services",
    description:
      data.meta?.description ||
      "Professional event management services in Delhi NCR.",
    serviceType: data.meta?.title || "Event Management Services",
    url: `${siteUrl}/service/${slug}`,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Delhi NCR",
    },
    provider: {
      "@type": "Organization",
      name: "Event Management Delhi",
      url: siteUrl,
      logo: `${siteUrl}/assets/img/event-management-delhi-com.jpg`,
    },
  };
}

// 5. FAQPage (built from data.faqs)
function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;

  return {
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
}

/* ============================================================
   PAGE COMPONENT
   ============================================================ */
export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const data = Object.prototype.hasOwnProperty.call(pageData, slug)
    ? pageData[slug]
    : undefined;

  if (!data) {
    notFound();
  }

  // Build all schemas for this page
  const schemas = [
    buildBreadcrumbSchema(data.hero.breadcrumb, slug),
    organizationSchema,
    professionalServiceSchema,
    buildServiceSchema(slug, data),
    buildFaqSchema(data.faqs),
  ].filter(Boolean); // removes null (e.g. if no FAQs)

  return (
    <>
      {/* JSON-LD Schema */}
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Servicelayout data={data} />
    </>
  );
}