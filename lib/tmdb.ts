import { MediaDetails, MediaItem, TmdbListResponse, WatchProvidersResponse } from "@/lib/types";

const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbFetch<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    throw new Error(
      "TMDB_ACCESS_TOKEN is missing. Copy .env.example to .env.local and add your token."
    );
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("language", "en-US");

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    },
    next: { revalidate: 1800 }
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}.`);
  }

  return response.json() as Promise<T>;
}

export function getTrending(type: "movie" | "tv" | "all" = "all") {
  return tmdbFetch<TmdbListResponse<MediaItem>>(`/trending/${type}/week`);
}

export function searchMulti(query: string, page = "1") {
  return tmdbFetch<TmdbListResponse<MediaItem>>("/search/multi", {
    query,
    page,
    include_adult: "false"
  });
}

export function discover(type: "movie" | "tv", params: Record<string, string>) {
  return tmdbFetch<TmdbListResponse<MediaItem>>(`/discover/${type}`, {
    include_adult: "false",
    ...params
  });
}

export function getDetails(type: "movie" | "tv", id: string) {
  return tmdbFetch<MediaDetails>(`/${type}/${id}`, {
    append_to_response: "credits,videos,recommendations,similar"
  });
}


export function getWatchProviders(type: "movie" | "tv", id: string) {
  return tmdbFetch<WatchProvidersResponse>(`/${type}/${id}/watch/providers`);
}
