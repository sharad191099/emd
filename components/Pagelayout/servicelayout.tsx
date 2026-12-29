import Herosection from "@/components/Service/Herosection";
import Partners from "@/components/Service/Partners";
import EventHighlights from "@/components/Service/Eventhighlights";
import Lowerservicecards from "@/components/Service/Lowerservicecard";
import ServiceFAQ from "@/components/Pagelayout/ServiceFAQ";

export type ServicePageData = {
    meta?: {
    title?: string;
    description?: string;
    keywords?: string[];
    image?: string;
  };
  
  hero: {
    breadcrumb: {
      label: string;
      href?: string;
    }[];
    heading: {
      text: string;
      highlight?: boolean;
    }[];
    backgroundImage?: string;
    backgroundVideo?: string;
    description: string;
  };

  sectionHeading: string[];
  introHtml: string;
  detailsHtml: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  lowerServices: {
    id: number;
    number: string;
    title: string;
    description: string;
    link: string;
  }[];
};

export default function Servicelayout({
  data,
}: {
  data: ServicePageData;
}) {
  return (
    <main>
      {/* HERO SECTION */}
      <Herosection {...data.hero} />

      {/* FIRST CONTAINER */}
      <section className="w-full bg-white py-12 lg:py-20">
        <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">

          {/* LEFT SIDE */}
          <div className="min-w-0 w-full">
            <h1 className="text-[34px] font-bold uppercase leading-[1.1] tracking-tight text-[#111111] sm:text-[48px] lg:text-[75px]">
              {data.sectionHeading.map((heading, index) => (
                <span
                  key={index}
                  className={`block ${
                    index > 0 ? "text-[#1675b9]" : ""
                  }`}
                >
                  {heading}
                </span>
              ))}
            </h1>

            <div className="mt-8">
              <Partners />
            </div>
          </div>

          {/* RIGHT SIDE HTML FROM JSON */}
          <div
            className="service-right-page-content min-w-0 w-full pt-1"
            dangerouslySetInnerHTML={{
              __html: data.introHtml,
            }}
          />
        </div>
      </section>

      {/* SECOND CONTAINER */}
      <section className="w-full bg-white px-4 mb-2 sm:px-8">
        <div
          className="service-details-content mx-auto grid max-w-[1450px] grid-cols-1 gap-x-20 gap-y-10 md:grid-cols-2"
          dangerouslySetInnerHTML={{
            __html: data.detailsHtml,
          }}
        />
      </section>

      {/* FAQ SECTION */}
      <section className="w-full bg-white px-4 pb-12 sm:px-8">
        <div className="mx-auto max-w-[1350px]">
          <ServiceFAQ faqs={data.faqs} />
        </div>
      </section>

      {/* OTHER COMPONENTS */}
      <EventHighlights />

      <Lowerservicecards items={data.lowerServices} />
    </main>
  );
}
