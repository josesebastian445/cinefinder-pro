import Link from "next/link";
import ProviderList from "@/components/ProviderList";
import { getDetails, getWatchProviders } from "@/lib/tmdb";

const supportedRegions = [
  { code: "AE", name: "UAE" },
  { code: "AU", name: "Australia" },
  { code: "NZ", name: "New Zealand" },
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" }
];

export default async function ProvidersPage({
  params,
  searchParams
}: {
  params: { type: string; id: string };
  searchParams: { region?: string };
}) {
  const type = params.type === "tv" ? "tv" : "movie";
  const selectedRegion = supportedRegions.some((item) => item.code === searchParams.region)
    ? searchParams.region!
    : "AE";

  try {
    const [details, providers] = await Promise.all([
      getDetails(type, params.id),
      getWatchProviders(type, params.id)
    ]);

    const title = details.title || details.name || "Title";
    const region = providers.results?.[selectedRegion];

    return (
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-8">
        <Link
          href={`/${type}/${params.id}`}
          className="text-sm font-semibold text-red-400 hover:text-red-300"
        >
          ← Back to {title}
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">
            Regional availability
          </p>
          <h1 className="mt-2 text-4xl font-black">{title}</h1>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {supportedRegions.map((item) => (
            <Link
              key={item.code}
              href={`/providers/${type}/${params.id}?region=${item.code}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                item.code === selectedRegion
                  ? "bg-red-600 text-white"
                  : "border border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <ProviderList region={region} countryCode={selectedRegion} />
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className="text-3xl font-bold">Provider information unavailable</h1>
        <p className="mt-4 text-slate-400">
          {error instanceof Error ? error.message : "Please try again."}
        </p>
      </main>
    );
  }
}
