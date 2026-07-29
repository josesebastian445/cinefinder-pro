"use client";

import Image from "next/image";
import Link from "next/link";
import { BookmarkPlus, Play, Star } from "lucide-react";
import MediaGrid from "@/components/MediaGrid";
import { MediaDetails } from "@/lib/types";
import { addToWatchlist } from "@/lib/watchlist";

export default function DetailsPage({
  item,
  type
}: {
  item: MediaDetails;
  type: "movie" | "tv";
}) {
  const title = item.title || item.name || "Untitled";
  const date = item.release_date || item.first_air_date;
  const trailer = item.videos?.results.find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser")
  );
  const suggested =
    item.recommendations?.results?.length
      ? item.recommendations.results
      : item.similar?.results || [];

  return (
    <>
      <section className="relative isolate min-h-[560px] overflow-hidden border-b border-white/10">
        {item.backdrop_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
            alt=""
            fill
            priority
            className="-z-20 object-cover"
          />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#080b12] via-[#080b12]/90 to-[#080b12]/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080b12] via-transparent to-black/20" />

        <div className="mx-auto flex min-h-[560px] max-w-7xl items-end gap-8 px-4 py-14">
          {item.poster_path ? (
            <div className="relative hidden aspect-[2/3] w-64 shrink-0 overflow-hidden rounded-2xl shadow-2xl md:block">
              <Image
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
              {type === "movie" ? "Movie" : "TV Series"}
            </p>
            <h1 className="mt-2 text-4xl font-black sm:text-6xl">{title}</h1>
            {item.tagline ? (
              <p className="mt-3 text-lg italic text-slate-300">{item.tagline}</p>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span>{date?.slice(0, 4) || "Unknown year"}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-current text-yellow-400" />
                {(item.vote_average || 0).toFixed(1)}
              </span>
              {item.runtime ? (
                <>
                  <span>•</span>
                  <span>{item.runtime} min</span>
                </>
              ) : null}
              {item.number_of_seasons ? (
                <>
                  <span>•</span>
                  <span>{item.number_of_seasons} seasons</span>
                </>
              ) : null}
            </div>

            <p className="mt-6 max-w-2xl leading-7 text-slate-200">
              {item.overview || "No description is available."}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {trailer ? (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 font-semibold hover:bg-red-500"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Watch trailer
                </a>
              ) : null}
              <button
                onClick={() => {
                  addToWatchlist({ ...item, media_type: type });
                  window.dispatchEvent(new Event("watchlist-updated"));
                }}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-5 py-3 font-semibold hover:bg-white/10"
              >
                <BookmarkPlus className="h-4 w-4" />
                Add to watchlist
              </button>
              <Link
                href={`/providers/${type}/${item.id}?region=AE`}
                className="inline-flex items-center rounded-full border border-white/20 bg-black/30 px-5 py-3 font-semibold hover:bg-white/10"
              >
                Where to watch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12">
        {item.credits?.cast?.length ? (
          <section>
            <h2 className="mb-6 text-2xl font-bold">Cast</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
              {item.credits.cast.slice(0, 14).map((member) => (
                <article key={member.id} className="overflow-hidden rounded-2xl bg-white/5">
                  <div className="relative aspect-[2/3] bg-slate-800">
                    {member.profile_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w300${member.profile_path}`}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="p-3">
                    <p className="truncate font-semibold">{member.name}</p>
                    <p className="truncate text-sm text-slate-400">
                      {member.character || "Cast"}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {suggested.length ? (
          <section>
            <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
            <MediaGrid
              items={suggested.slice(0, 12).map((media) => ({
                ...media,
                media_type: type
              }))}
            />
          </section>
        ) : null}
      </div>
    </>
  );
}
