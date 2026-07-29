import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold">Title not found</h1>
      <p className="mt-4 text-slate-400">
        The movie or series could not be loaded.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-red-600 px-5 py-3 font-semibold"
      >
        Return home
      </Link>
    </div>
  );
}
