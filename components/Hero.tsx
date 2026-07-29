import Link from "next/link";
import Image from "next/image";
import { Play, Search } from "lucide-react";
import { MediaItem } from "@/lib/types";

export default function Hero({ item }: { item?: MediaItem }) {
  const title = item?.title || item?.name || "Discover your next favourite";
  const type = item?.media_type === "tv" ? "tv" : "movie";
  const href = item ? `/${type}/${item.id}` : "/search";
  const backdrop = item?.backdrop_path;

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      {backdrop ? (
        <Image
          src={`https://image.tmdb.org/t/p/original${backdrop}`}
          alt=""
          fill
          priority
          className="-z-20 object-cover"
        />
      ) : null}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b12] via-[#080b12]/85 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b12] via-transparent to-transparent" />

      <div className="mx-auto flex min-h-[520px] max-w-7xl items-end px-4 py-16">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
            Movie and series discovery
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-6xl">{title}</h1>
          <p className="mt-5 line-clamp-2 max-w-xl text-base text-slate-300 sm:text-lg">
            {item?.overview ||
              "Search, explore and save films and television series you want to watch."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 font-semibold hover:bg-red-500"
            >
              <Play className="h-4 w-4 fill-current" />
              View details
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-5 py-3 font-semibold backdrop-blur hover:bg-white/10"
            >
              <Search className="h-4 w-4" />
              Start searching
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
