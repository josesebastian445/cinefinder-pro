export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">
        About the platform
      </p>
      <h1 className="mt-3 text-5xl font-black">Find the right title before opening a streaming app.</h1>
      <div className="mt-8 space-y-5 text-lg leading-8 text-slate-300">
        <p>
          CineFinder combines cinematic browsing, genre discovery, mood-based recommendations,
          title search, watchlists, and regional provider information.
        </p>
        <p>
          It does not host full copyrighted movies or television episodes. It helps users discover
          content and then directs them to legitimate providers where availability is listed.
        </p>
      </div>
    </main>
  );
}
