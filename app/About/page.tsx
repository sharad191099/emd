import type { Metadata } from "next";
import Aboutpage from "./Aboutpage";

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

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],

    shortcut: "/favicon.ico",
  },

  authors: [{ name: "Event Management Delhi" }],
  creator: "Event Management Delhi",
  publisher: "Event Management Delhi",

  other: {
    "DC.title": "Event Management Delhi",
    "geo.region": "IN-UP",
    "copyright": "Event Management Delhi",
    "coverage": "India",
  },
};

 export default function AboutPage() {
    return (
    <Aboutpage />
);
}
