import { MediaItem } from "@/lib/types";

const KEY = "cinefinder-watchlist";

export function getWatchlist(): MediaItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function addToWatchlist(item: MediaItem) {
  const current = getWatchlist();
  const type = item.media_type || (item.title ? "movie" : "tv");
  const exists = current.some(
    (saved) =>
      saved.id === item.id &&
      (saved.media_type || (saved.title ? "movie" : "tv")) === type
  );

  if (!exists) {
    localStorage.setItem(KEY, JSON.stringify([{ ...item, media_type: type }, ...current]));
  }
}

export function removeFromWatchlist(id: number, mediaType?: string) {
  const current = getWatchlist();
  const next = current.filter((item) => {
    const type = item.media_type || (item.title ? "movie" : "tv");
    return !(item.id === id && (!mediaType || mediaType === type));
  });
  localStorage.setItem(KEY, JSON.stringify(next));
}
