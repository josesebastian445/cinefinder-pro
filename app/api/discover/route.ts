import { NextRequest, NextResponse } from "next/server";
import { discover } from "@/lib/tmdb";
import { moods, MoodKey } from "@/lib/moods";

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type") === "tv" ? "tv" : "movie";
  const moodKey = request.nextUrl.searchParams.get("mood") as MoodKey | null;
  const mood = moodKey && moods[moodKey] ? moods[moodKey] : undefined;
  const genre = request.nextUrl.searchParams.get("genre");
  const rating = request.nextUrl.searchParams.get("rating");
  const year = request.nextUrl.searchParams.get("year");
  const sort = request.nextUrl.searchParams.get("sort");

  const genreIds = genre
    ? [Number(genre)]
    : mood
      ? type === "movie"
        ? mood.movieGenres
        : mood.tvGenres
      : [];

  const params: Record<string, string> = {
    sort_by: sort || mood?.sortBy || "popularity.desc",
    "vote_count.gte": "50"
  };

  if (genreIds.length) params.with_genres = genreIds.join("|");
  if (rating || mood?.minimumRating) {
    params["vote_average.gte"] = rating || String(mood?.minimumRating);
  }
  if (year) {
    params[type === "movie" ? "primary_release_year" : "first_air_date_year"] = year;
  }

  try {
    const results = await discover(type, params);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unable to discover titles."
      },
      { status: 500 }
    );
  }
}
