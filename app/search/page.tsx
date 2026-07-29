import MediaGrid from "@/components/MediaGrid";
import { searchMulti } from "@/lib/tmdb";

export default async function SearchPage({
  searchParams
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q?.trim() || "";

  if (!query) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold">Search CineFinder</h1>
        <p className="mt-4 text-slate-400">
          Use the search bar to find movies, series or people.
        </p>
      </div>
    );
  }

  try {
    const response = await searchMulti(query);

    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="mb-2 text-3xl font-bold">Search results</h1>
        <p className="mb-8 text-slate-400">
          {response.total_results} results for “{query}”
        </p>
        <MediaGrid items={response.results} />
      </div>
    );
  } catch (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">Search unavailable</h1>
        <p className="mt-4 text-slate-400">
          {error instanceof Error ? error.message : "Please try again."}
        </p>
      </div>
    );
  }
}
