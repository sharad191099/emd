import HeroHeader from "@/components/About/Header";
import Cardgrid from "@/components/Article/Cardgrid"
import blogsData from "@/app/data/blogs/blogs.json";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Event Management Company in Delhi NCR",

  description:
    "Discover expert articles and insights on corporate event management, including conferences, business events, product launches, exhibitions, and brand activations by a trusted corporate event management company.",

  keywords: ["corporate event management company, corporate event management, corporate event planning, business events management, conference management, product launch planning, exhibition management, brand activation"],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "https://www.event-management-delhi.com/articles",
  },

  openGraph: {
    title: "Corporate Event Management Company in Delhi NCR",
    description:
      "Discover expert articles and insights on corporate event management, including conferences, business events, product launches, exhibitions, and brand activations by a trusted corporate event management company.",
    url: "https://www.event-management-delhi.com/",
    siteName: "Event Management Delhi",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
        width: 1200,
        height: 630,
        alt: "Event Management Services in Delhi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Corporate Event Management Company in Delhi NCR",
    description:
      "Discover expert articles and insights on corporate event management, including conferences, business events, product launches, exhibitions, and brand activations by a trusted corporate event management company.",
    images: [
      "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
    ],
  },
};

const articleschema ={
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.event-management-delhi.com",
        },
         {
          "@type": "ListItem",
          position: 2,
          name: "Articles",
          item: "https://www.event-management-delhi.com/articles",
        },
      ],
    },
    {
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
    },
    {
      "@type": "ProfessionalService",
      name: "Event Management Delhi",
      url: "https://www.event-management-delhi.com/",
      description: "Professional event management services in Delhi NCR.",
      image:
        "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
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
    },
  ],
};


export default function ArticlesPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleschema).replace(/</g, "\\u003c"),
        }}
      />

      <HeroHeader
        layout="title"
        heading={[
          { text: "Corporate Event " },
          { text: "Management Company", highlight: true },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Articles" },
        ]}
        rightTitle="ARTICLES"
      />

      <section className="mb-25 mx-auto max-w-[1350px] px-5 py-16 md:px-8 md:py-10">
        <div className="mb-16">
          <p className="text-justify text-sm leading-7 text-gray-900 sm:text-base md:leading-7 md:text-[18px]"> 
          EMD is a leading corporate event management company in Delhi, delivering end-to-end solutions for high-profile events, conferences, and business meetings. With strong expertise in planning, production, and execution, EMD ensures seamless experiences, professional coordination, and impactful event outcomes tailored to corporate and government requirements.
          </p>
        </div>

        <div className="flex flex-col gap-7">
            <Cardgrid articles={blogsData} />
        </div>
      </section>
    </main>
  );
}