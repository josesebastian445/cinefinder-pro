import Image from "next/image";

export interface Provider {
  provider_id: number;
  provider_name: string;
  logo_path?: string | null;
}

export interface WatchProviderRegion {
  link?: string;
  flatrate?: Provider[];
  free?: Provider[];
  ads?: Provider[];
  rent?: Provider[];
  buy?: Provider[];
}

const groups: { key: keyof WatchProviderRegion; label: string }[] = [
  { key: "flatrate", label: "Stream" },
  { key: "free", label: "Free" },
  { key: "ads", label: "With ads" },
  { key: "rent", label: "Rent" },
  { key: "buy", label: "Buy" }
];

export default function ProviderList({
  region,
  countryCode
}: {
  region?: WatchProviderRegion;
  countryCode: string;
}) {
  if (!region) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-400">
        No provider information is currently available for {countryCode}.
      </div>
    );
  }

  const availableGroups = groups.filter(
    ({ key }) => Array.isArray(region[key]) && (region[key] as Provider[]).length > 0
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">Where to watch</h2>
        {region.link ? (
          <a
            href={region.link}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-red-400 hover:text-red-300"
          >
            View availability
          </a>
        ) : null}
      </div>

      {availableGroups.length ? (
        <div className="mt-5 space-y-5">
          {availableGroups.map(({ key, label }) => (
            <div key={key}>
              <p className="mb-3 text-sm font-semibold text-slate-300">{label}</p>
              <div className="flex flex-wrap gap-3">
                {(region[key] as Provider[]).map((provider) => (
                  <div
                    key={`${key}-${provider.provider_id}`}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-2 pr-4"
                  >
                    {provider.logo_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                        alt={provider.provider_name}
                        width={42}
                        height={42}
                        className="rounded-lg"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-lg bg-white/10" />
                    )}
                    <span className="text-sm font-semibold">{provider.provider_name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-slate-400">
          No streaming, rental, or purchase options are currently listed for {countryCode}.
        </p>
      )}

      <p className="mt-5 text-xs text-slate-500">
        Availability data is regional and can change. Check the provider before subscribing or paying.
      </p>
    </div>
  );
}
