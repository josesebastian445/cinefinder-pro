import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-4 py-10 text-sm text-slate-400 sm:grid-cols-3 sm:px-8">
        <div>
          <p className="text-lg font-black text-white">CineFinder</p>
          <p className="mt-3 max-w-sm leading-6">
            Discover movies and series by genre, mood, rating, year, and streaming availability.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link href="/discover" className="hover:text-white">Discover</Link>
            <Link href="/search" className="hover:text-white">Search</Link>
            <Link href="/watchlist" className="hover:text-white">My List</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Data</p>
          <p className="mt-3 leading-6">
            Movie metadata and images are supplied by TMDB. Streaming availability may vary by region.
          </p>
        </div>
      </div>
    </footer>
  );
}
