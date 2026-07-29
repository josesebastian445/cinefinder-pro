"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { movieGenres, tvGenres } from "@/lib/genres";
import { moodOptions } from "@/lib/moods";

export default function DiscoverFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const type = (searchParams.get("type") || "movie") as "movie" | "tv";
  const selectedMood = searchParams.get("mood") || "";
  const selectedGenre = searchParams.get("genre") || "";
  const minRating = searchParams.get("rating") || "";
  const year = searchParams.get("year") || "";
  const sort = searchParams.get("sort") || "popularity.desc";

  function update(values: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(values).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });

    router.push(`/discover?${params.toString()}`);
  }

  const genres = type === "movie" ? movieGenres : tvGenres;

  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div>
        <label className="mb-2 block text-sm font-semibold">Content type</label>
        <div className="grid grid-cols-2 gap-2">
          {(["movie", "tv"] as const).map((value) => (
            <button
              key={value}
              onClick={() =>
                update({
                  type: value,
                  genre: "",
                  mood: selectedMood
                })
              }
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                type === value
                  ? "bg-red-600"
                  : "border border-white/10 bg-black/20 hover:bg-white/10"
              }`}
            >
              {value === "movie" ? "Movies" : "TV Series"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label className="mb-2 block text-sm font-semibold">How do you feel?</label>
        <div className="grid grid-cols-2 gap-2">
          {moodOptions.map((mood) => (
            <button
              key={mood.key}
              onClick={() =>
                update({
                  mood: selectedMood === mood.key ? "" : mood.key,
                  genre: ""
                })
              }
              title={mood.description}
              className={`rounded-xl px-3 py-3 text-left text-sm transition ${
                selectedMood === mood.key
                  ? "bg-red-600"
                  : "border border-white/10 bg-black/20 hover:bg-white/10"
              }`}
            >
              <span className="mr-2">{mood.emoji}</span>
              {mood.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="genre" className="mb-2 block text-sm font-semibold">
          Genre
        </label>
        <select
          id="genre"
          value={selectedGenre}
          onChange={(event) =>
            update({ genre: event.target.value, mood: "" })
          }
          className="w-full rounded-xl border border-white/10 bg-[#111827] px-3 py-2 outline-none focus:border-red-500"
        >
          <option value="">All genres</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="rating" className="mb-2 block text-sm font-semibold">
          Minimum rating
        </label>
        <select
          id="rating"
          value={minRating}
          onChange={(event) => update({ rating: event.target.value })}
          className="w-full rounded-xl border border-white/10 bg-[#111827] px-3 py-2 outline-none focus:border-red-500"
        >
          <option value="">Any rating</option>
          <option value="5">5+</option>
          <option value="6">6+</option>
          <option value="7">7+</option>
          <option value="8">8+</option>
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="year" className="mb-2 block text-sm font-semibold">
          Release year
        </label>
        <input
          id="year"
          inputMode="numeric"
          value={year}
          onChange={(event) =>
            update({ year: event.target.value.replace(/\D/g, "").slice(0, 4) })
          }
          placeholder="Example: 2024"
          className="w-full rounded-xl border border-white/10 bg-[#111827] px-3 py-2 outline-none focus:border-red-500"
        />
      </div>

      <div className="mt-6">
        <label htmlFor="sort" className="mb-2 block text-sm font-semibold">
          Sort by
        </label>
        <select
          id="sort"
          value={sort}
          onChange={(event) => update({ sort: event.target.value })}
          className="w-full rounded-xl border border-white/10 bg-[#111827] px-3 py-2 outline-none focus:border-red-500"
        >
          <option value="popularity.desc">Most popular</option>
          <option value="vote_average.desc">Highest rated</option>
          <option value="primary_release_date.desc">Newest movies</option>
          <option value="first_air_date.desc">Newest series</option>
        </select>
      </div>

      <button
        onClick={() => router.push("/discover?type=movie")}
        className="mt-6 w-full rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold hover:bg-white/10"
      >
        Reset filters
      </button>
    </aside>
  );
}
