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
  return Object.keys(pageData).map((slug) => ({
    slug,
  }));
}

export const dynamicParams = false;

// GENERATE DYNAMIC METADATA
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {

  const { slug } = await params;

  const data = Object.hasOwn(pageData, slug)
    ? pageData[slug]
    : undefined;

  if (!data) {
    notFound();
  }

  const title =
    data.meta?.title || "Default Page Title";

  const description =
    data.meta?.description || "Hire a professional event management company in Delhi NCR. EMD delivers corporate events, conferences, exhibitions, offsite programs & private celebrations.";

  const keywords =
    data.meta?.keywords || ["event management company in Delhi, event planner in Delhi, corporate event organizer Delhi NCR, wedding planner Delhi, event company Delhi NCR, event production services Delhi, conference planner Delhi, event management Delhi"];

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


export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const data = Object.prototype.hasOwnProperty.call(pageData, slug)
    ? pageData[slug]
    : undefined;

  if (!data) {
    notFound();
  }

  return <Servicelayout data={data} />;
}