import StreamingHero from "@/components/StreamingHero";
import MediaRow from "@/components/MediaRow";
import { discover, getTrending } from "@/lib/tmdb";

export default async function HomePage() {
  try {
    const [all, movies, tv, topMovies, topTv] = await Promise.all([
      getTrending("all"),
      getTrending("movie"),
      getTrending("tv"),
      discover("movie", {
        sort_by: "vote_average.desc",
        "vote_count.gte": "1000"
      }),
      discover("tv", {
        sort_by: "vote_average.desc",
        "vote_count.gte": "500"
      })
    ]);

    return (
      <>
        <StreamingHero item={all.results[0]} />

        <div className="-mt-10 space-y-10 pb-16">
          <MediaRow
            title="Trending Now"
            items={all.results.slice(0, 20)}
          />

          <MediaRow
            title="Popular Movies"
            items={movies.results.slice(0, 20).map((item) => ({
              ...item,
              media_type: "movie"
            }))}
          />

          <MediaRow
            title="Binge-worthy Series"
            items={tv.results.slice(0, 20).map((item) => ({
              ...item,
              media_type: "tv"
            }))}
          />

          <MediaRow
            title="Top Rated Movies"
            items={topMovies.results.slice(0, 20).map((item) => ({
              ...item,
              media_type: "movie"
            }))}
          />

          <MediaRow
            title="Critically Acclaimed Series"
            items={topTv.results.slice(0, 20).map((item) => ({
              ...item,
              media_type: "tv"
            }))}
          />
        </div>
      </>
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load movie data.";

    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold">CineFinder is ready</h1>
        <p className="mt-4 text-slate-300">{message}</p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
          <p className="font-semibold">To connect TMDB:</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-slate-300">
            <li>Copy .env.example to .env.local.</li>
            <li>Add your TMDB Read Access Token.</li>
            <li>Restart the development server.</li>
          </ol>
        </div>
      </div>
    );
  }
}
