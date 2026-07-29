import Link from "next/link";
import Image from "next/image";
import { Info, Play, Star } from "lucide-react";
import { MediaItem } from "@/lib/types";

export default function StreamingHero({ item }: { item?: MediaItem }) {
  const title = item?.title || item?.name || "Discover your next watch";
  const type = item?.media_type === "tv" ? "tv" : "movie";
  const href = item ? `/${type}/${item.id}` : "/discover";

  return (
    <section className="relative isolate min-h-[72vh] overflow-hidden">
      {item?.backdrop_path ? (
        <Image
          src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
          alt=""
          fill
          priority
          className="-z-30 object-cover object-center"
        />
      ) : null}

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black via-black/75 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b12] via-transparent to-black/20" />

      <div className="mx-auto flex min-h-[72vh] max-w-[1600px] items-end px-4 pb-20 pt-28 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
            Featured this week
          </p>

          <h1 className="text-5xl font-black leading-none sm:text-7xl">{title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              {(item?.vote_average || 0).toFixed(1)}
            </span>
            <span>•</span>
            <span>
              {(item?.release_date || item?.first_air_date || "").slice(0, 4) ||
                "New"}
            </span>
            <span>•</span>
            <span>{type === "movie" ? "Movie" : "Series"}</span>
          </div>

          <p className="mt-5 line-clamp-2 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
            {item?.overview ||
              "Browse trending movies and series, explore by mood and genre, and build your personal watchlist."}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-bold text-black hover:bg-white/80"
            >
              <Play className="h-5 w-5 fill-current" />
              Play trailer
            </Link>

            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-md bg-white/20 px-6 py-3 font-bold backdrop-blur hover:bg-white/30"
            >
              <Info className="h-5 w-5" />
              More info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
