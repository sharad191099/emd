"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";

const events = [
  {
    id: 1,
    title: "Family Day Celebration Event",
    company: "Infosys",
    image: "/assets/img/services/infosys-family-day-celebration-event.jpg",
  },
  {
    id: 2,
    title: "Muthoot Group",
    company: "Offsite Event",
    image: "/assets/img/services/muthoot-offsite-event.jpg",
  },
  {
    id: 3,
    title: "Family Day Celebration Event",
    company: "ATS HomeKraft",
    image: "/assets/img/services/ats-homekraft-family-day-celebration-event.jpg",
  },
  {
    id: 4,
    title: "Conference Event",
    company: "Betronomy AI",
    image: "/assets/img/services/betronomy-ai-conference-event.jpg",
  },
];

export default function EventHighlights() {
  const sliderRef = useRef<HTMLDivElement>(null);

const moveSlider = (direction: "left" | "right") => {
  const slider = sliderRef.current;
  if (!slider) return;

  const card = slider.querySelector<HTMLElement>(
    "[data-event-card]"
  );

  if (!card) return;

  const gap =
    parseFloat(window.getComputedStyle(slider).gap) || 0;

  const distance = card.offsetWidth + gap;

  slider.scrollBy({
    left: direction === "right" ? distance : -distance,
    behavior: "smooth",
  });
};

useEffect(() => {
  const slider = sliderRef.current;
  if (!slider) return;

  const getSetWidth = () => {
    const card = slider.querySelector<HTMLElement>(
      "[data-event-card]"
    );

    if (!card) return 0;

    const gap =
      parseFloat(window.getComputedStyle(slider).columnGap) || 0;

    return (card.offsetWidth + gap) * events.length;
  };

  const resetPosition = () => {
    const setWidth = getSetWidth();
    if (!setWidth) return;

    if (slider.scrollLeft < setWidth * 0.5) {
      slider.scrollLeft += setWidth;
    } else if (slider.scrollLeft > setWidth * 1.5) {
      slider.scrollLeft -= setWidth;
    }
  };

  slider.scrollLeft = getSetWidth();

  slider.addEventListener("scrollend", resetPosition);

  return () => {
    slider.removeEventListener("scrollend", resetPosition);
  };
}, []);

  return (
    <section className="w-full overflow-hidden bg-white py-12 sm:py-16">

      {/* Heading */}
      <div className="mx-auto max-w-[1350px] px-5 sm:px-8">
        <h2 className="max-w-[650px] text-4xl font-semibold leading-[1.15] tracking-tight text-[#111111] sm:text-5xl lg:text-[52px]">
          Our{" "}
          <span className="font-normal italic text-[#1675b9]">
            Latest
          </span>{" "}
          Corporate
          <br />
          Event{" "}
          <span className="font-normal italic text-[#1675b9]">
            Highlights
          </span>
        </h2>
      </div>

      {/* Slider line and arrows */}
      <div className="relative mt-16 flex h-12 items-center justify-center">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#e7e7e7]" />

        <div className="relative flex items-center gap-6 bg-white px-3">

          <button
            type="button"
            aria-label="Previous events"
            onClick={() => moveSlider("left")}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e8e8e8] bg-white text-2xl transition-colors duration-300 hover:border-[#1675b9] hover:text-[#1675b9]"
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Next events"
            onClick={() => moveSlider("right")}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e8e8e8] bg-white text-2xl transition-colors duration-300 hover:border-[#1675b9] hover:text-[#1675b9]"
          >
            →
          </button>

        </div>
      </div>

      {/* Event slider */}
      <div
  ref={sliderRef}
  className="mt-12 flex w-full gap-[38px] overflow-x-auto px-5 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
>
  {[...events, ...events, ...events].map((event, index) => (
    <article
      key={`${event.id}-${index}`}
      data-event-card
      className="group w-[85vw] max-w-[390px] shrink-0 sm:w-[390px]"
    >
      <div className="relative h-[375px] w-full overflow-hidden bg-gray-100">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 85vw, 390px"
          className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        />
      </div>

      <div className="pt-7">
        <h3 className="text-lg font-medium leading-snug text-[#171717] sm:text-xl">
          {event.title}
        </h3>

        <p className="mt-1 text-sm text-[#777777] sm:text-base">
          {event.company}
        </p>
      </div>
    </article>
  ))}
</div>

    </section>
  );
}
