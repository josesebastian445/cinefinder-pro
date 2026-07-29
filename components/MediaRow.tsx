"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import MediaCard from "@/components/MediaCard";
import { MediaItem } from "@/lib/types";

export default function MediaRow({
  title,
  items
}: {
  title: string;
  items: MediaItem[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    ref.current?.scrollBy({
      left: direction === "left" ? -900 : 900,
      behavior: "smooth"
    });
  }

  return (
    <section className="group/row relative">
      <div className="mb-4 flex items-center justify-between px-4 sm:px-8">
        <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => scroll("left")}
            className="rounded-full border border-white/10 bg-black/40 p-2 hover:bg-white/10"
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="rounded-full border border-white/10 bg-black/40 p-2 hover:bg-white/10"
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <div
            key={`${item.media_type || "media"}-${item.id}`}
            className="w-[155px] shrink-0 snap-start sm:w-[185px] lg:w-[205px]"
          >
            <MediaCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
