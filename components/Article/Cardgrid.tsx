"use client";

import { useState } from "react";
import EventCard from "@/components/Article/EventCard";
import Pagination from "@/components/Article/Pagination";
import type { EventCardProps } from "@/components/Article/EventCard";

export default function Cardgrid({
  articles,
}: {
  articles: EventCardProps[];
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(articles.length / itemsPerPage);

  const currentArticles = articles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="mt-6 mb-4 bg-white px-5 md:px-10">
      <div className="mx-auto flex max-w-[1350px] flex-col gap-8">
        {currentArticles.map((article) => (
          <EventCard
            key={article.url}
            image={article.image}
            author={article.author}
            date={article.date}
            title={article.title}
            description={article.description}
            url={article.url}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </section>
  );
}