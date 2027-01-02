import AboutPage from "@/app/about/Aboutpage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Event Management Company in Delhi (EMD)",

  description:
    "About Event Management Delhi (EMD), a professional event management company delivering corporate events, weddings, concerts, exhibitions, brand activations, and luxury celebrations across India.",

  keywords: [
    "about event management company in Delhi",
    "event management company in Delhi",
    "event management Delhi EMD",
    "event planners in Delhi",
    "corporate event organizer Delhi NCR",
    "corporate event management company",
    "wedding planner Delhi",
    "luxury event management",
    "brand activation company Delhi",
    "concert management company",
    "exhibition organizers Delhi",
    "event production company India",
    "creative event planning",
    "professional event management services",
    "Pan India event management company",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "https://www.event-management-delhi.com/about",
  },

  openGraph: {
    type: "website",
    title: "About Us | Event Management Company in Delhi (EMD)",
    description:
      "Discover Event Management Delhi (EMD), offering creative event planning, corporate events, weddings, concerts, exhibitions, brand activations, and luxury event experiences.",
    url: "https://www.event-management-delhi.com/about",
    siteName: "Event Management Delhi",
    locale: "en_IN",
    images: [
      {
        url: "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
        width: 1200,
        height: 630,
        alt: "Event Management Delhi - Event Planning Company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Us | Event Management Company in Delhi (EMD)",
    description:
      "Learn about Event Management Delhi, a creative event management company specializing in corporate events, weddings, concerts, exhibitions, and luxury celebrations.",
    images: [
      "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
    ],
  },
};

// About Page JSON-LD Schema

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.event-management-delhi.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://www.event-management-delhi.com/about",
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

export default function page(){
    return (
       <main>
         <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema).replace(/</g, "\\u003c"),
        }}
      />
      <AboutPage />
      </main>
  )
}