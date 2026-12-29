import ContactPage from "@/app/contact/contactpage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Event Management Company in Delhi (EMD)",

  description:
    "Contact Event Management Delhi (EMD) to plan weddings, corporate events, conferences, exhibitions, and private parties with expert event management support",

  keywords: ["contact event management company in delhi, event management delhi emd, hire event planner delhi ncr, corporate event services delhi, wedding event planner delhi"],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "https://www.event-management-delhi.com/contact",
  },

  openGraph: {
    title: "Contact Us | Event Management Company in Delhi (EMD)",
    description:
      "Contact Event Management Delhi (EMD) to plan weddings, corporate events, conferences, exhibitions, and private parties with expert event management support",
    url: "https://www.event-management-delhi.com/contact",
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
    title: "Contact Us | Event Management Company in Delhi (EMD)",
    description:
      "Contact Event Management Delhi (EMD) to plan weddings, corporate events, conferences, exhibitions, and private parties with expert event management support",
    images: [
      "https://www.event-management-delhi.com/assets/img/event-management-delhi-com.jpg",
    ],
  },
};

const contactPageSchema = {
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
          name: "Contact",
          item: "https://www.event-management-delhi.com/contact",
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
          __html: JSON.stringify(contactPageSchema).replace(/</g, "\\u003c"),
        }}
      />
    <ContactPage />
</main>
)
}