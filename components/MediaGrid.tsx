import MediaCard from "@/components/MediaCard";
import { MediaItem } from "@/lib/types";

export default function MediaGrid({ items }: { items: MediaItem[] }) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-dashed border-white/20 p-12 text-center text-slate-400">
        No titles found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((item) => (
        <MediaCard key={`${item.media_type || "media"}-${item.id}`} item={item} />
      ))}
    </div>
  );
}
