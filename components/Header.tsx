"use client";

import Link from "next/link";
import { Film, Search, Bookmark, Compass, Home } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = query.trim();
    if (value) router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/90 to-transparent">
      <div className="mx-auto flex max-w-[1600px] items-center gap-5 px-4 py-4 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-xl font-black">
          <Film className="text-red-500" />
          <span className="hidden sm:inline">CineFinder</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm md:flex">
          <Link href="/" className="flex items-center gap-2 hover:text-white">
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link href="/discover" className="flex items-center gap-2 text-slate-300 hover:text-white">
            <Compass className="h-4 w-4" />
            Discover
          </Link>
          <Link href="/watchlist" className="flex items-center gap-2 text-slate-300 hover:text-white">
            <Bookmark className="h-4 w-4" />
            My List
          </Link>
          <Link href="/about" className="text-slate-300 hover:text-white">
            About
          </Link>
        </nav>

        <form onSubmit={submit} className="relative ml-auto w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            aria-label="Search movies and TV series"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search..."
            className="w-full rounded-md border border-white/10 bg-black/40 py-2 pl-10 pr-4 outline-none backdrop-blur transition focus:border-white/30"
          />
        </form>
      </div>
    </header>
  );
}
