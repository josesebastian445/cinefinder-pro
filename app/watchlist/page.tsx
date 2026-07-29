"use client";

import { useEffect, useState } from "react";
import MediaGrid from "@/components/MediaGrid";
import { MediaItem } from "@/lib/types";
import { getWatchlist } from "@/lib/watchlist";

export default function WatchlistPage() {
  const [items, setItems] = useState<MediaItem[]>([]);

  useEffect(() => {
    const refresh = () => setItems(getWatchlist());
    refresh();
    window.addEventListener("watchlist-updated", refresh);
    return () => window.removeEventListener("watchlist-updated", refresh);
  }, []);

  return (
    <div className="mx-auto min-h-[70vh] max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">My watchlist</h1>
      <p className="mb-8 mt-2 text-slate-400">
        Saved locally in this browser.
      </p>
      <MediaGrid items={items} />
    </div>
  );
}
