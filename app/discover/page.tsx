import DiscoverFilters from "@/components/DiscoverFilters";
import MediaGrid from "@/components/MediaGrid";
import { discover } from "@/lib/tmdb";
import { moods, MoodKey } from "@/lib/moods";

interface DiscoverSearchParams {
  type?: string;
  mood?: string;
  genre?: string;
  rating?: string;
  year?: string;
  sort?: string;
}

export default async function DiscoverPage({
  searchParams
}: {
  searchParams: DiscoverSearchParams;
}) {
  const type = searchParams.type === "tv" ? "tv" : "movie";
  const moodKey = searchParams.mood as MoodKey | undefined;
  const mood = moodKey && moods[moodKey] ? moods[moodKey] : undefined;
  const manualGenre = searchParams.genre;
  const minimumRating = searchParams.rating || mood?.minimumRating?.toString();
  const sort =
    searchParams.sort ||
    mood?.sortBy ||
    "popularity.desc";

  const genreIds = manualGenre
    ? [Number(manualGenre)]
    : mood
      ? type === "movie"
        ? mood.movieGenres
        : mood.tvGenres
      : [];

  const params: Record<string, string> = {
    sort_by: sort,
    "vote_count.gte": "50",
    page: "1"
  };

  if (genreIds.length) {
    params.with_genres = genreIds.join("|");
  }

  if (minimumRating) {
    params["vote_average.gte"] = minimumRating;
  }

  if (searchParams.year) {
    params[type === "movie" ? "primary_release_year" : "first_air_date_year"] =
      searchParams.year;
  }

  try {
    const response = await discover(type, params);

    const heading = mood
      ? `${mood.emoji} ${mood.label} ${type === "movie" ? "movies" : "series"}`
      : manualGenre
        ? `Genre discovery`
        : `Discover ${type === "movie" ? "movies" : "TV series"}`;

    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">
            Find your next watch
          </p>
          <h1 className="mt-2 text-4xl font-black">{heading}</h1>
          <p className="mt-3 max-w-2xl text-slate-400">
            Browse by genre or choose an emotion to get titles matched to your mood.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <DiscoverFilters />
          <div>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {response.total_results.toLocaleString()} matching titles
              </p>
            </div>
            <MediaGrid
              items={response.results.map((item) => ({
                ...item,
                media_type: type
              }))}
            />
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <DiscoverFilters />
          <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
            <h1 className="text-3xl font-bold">Discovery unavailable</h1>
            <p className="mt-4 text-slate-400">
              {error instanceof Error ? error.message : "Please try again."}
            </p>
          </div>
        </div>
      </div>
    );
  }
}
