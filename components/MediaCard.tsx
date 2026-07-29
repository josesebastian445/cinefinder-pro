"use client";

import Image from "next/image";
import Link from "next/link";
import { BookmarkPlus, Star } from "lucide-react";
import { MediaItem } from "@/lib/types";
import { addToWatchlist } from "@/lib/watchlist";

function inferType(item: MediaItem): "movie" | "tv" | "person" {
  if (item.media_type) return item.media_type;
  return item.title ? "movie" : "tv";
}

export default function MediaCard({ item }: { item: MediaItem }) {
  const type = inferType(item);
  const title = item.title || item.name || "Untitled";
  const date = item.release_date || item.first_air_date || "";
  const imagePath = item.poster_path || item.profile_path;

  if (type === "person") {
    return (
      <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <div className="relative aspect-[2/3] bg-slate-800">
          {imagePath ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${imagePath}`}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-cover"
            />
          ) : null}
        </div>
        <div className="p-3 bg-gradient-to-t from-black to-[#141414]">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-slate-400">Person</p>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-hidden rounded-lg bg-[#141414] transition duration-300 hover:z-20 hover:scale-105 hover:shadow-2xl">
      <Link href={`/${type}/${item.id}`}>
        <div className="relative aspect-[2/3] bg-slate-800">
          {imagePath ? (
            <Image
              src={`https://image.tmdb.org/t/p/w500${imagePath}`}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-500">
              No image
            </div>
          )}
        </div>
      </Link>

      <div className="p-3 bg-gradient-to-t from-black to-[#141414]">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/${type}/${item.id}`} className="min-w-0">
            <h3 className="truncate font-semibold">{title}</h3>
          </Link>
          <button
            onClick={() => {
              addToWatchlist({ ...item, media_type: type });
              window.dispatchEvent(new Event("watchlist-updated"));
            }}
            aria-label={`Add ${title} to watchlist`}
            className="rounded-full p-1.5 hover:bg-white/10"
          >
            <BookmarkPlus className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
          <span>{date ? date.slice(0, 4) : "Unknown"}</span>
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-yellow-400" />
            {(item.vote_average || 0).toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}
