import Link from "next/link";
import { getCountries } from "@/lib/api";
import type { CountrySummary } from "@/lib/types/country";
import { Globe2 } from "lucide-react";

export const metadata = {
  title: "All Countries | VisaGlobe Hub",
  description: "Browse all countries with visa, job, and travel intelligence.",
};

export default async function CountriesPage() {
  let countries: CountrySummary[] = [];

  try {
    countries = await getCountries();
  } catch {
    countries = [];
  }

  const byRegion = countries.reduce<Record<string, CountrySummary[]>>((acc, country) => {
    const key = country.region;
    if (!acc[key]) acc[key] = [];
    acc[key].push(country);
    return acc;
  }, {});

  const regions = Object.keys(byRegion).sort();

  return (
    <main className="mx-auto min-h-[calc(100vh-8rem)] max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold text-slate-900">All Countries</h1>
      <p className="mt-2 text-slate-600">
        {countries.length} destinations — visa, jobs, travel, culture, and official links.
      </p>

      {countries.length === 0 && (
        <p className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          Backend is not running. Start API on port 8001, then refresh this page.
        </p>
      )}

      <div className="mt-10 space-y-12">
        {regions.map((region) => (
          <section key={region}>
            <h2 className="text-xl font-semibold text-slate-900">{region}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {byRegion[region].map((country) => (
                <Link
                  key={country.slug}
                  href={`/country/${country.slug}`}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-card transition hover:border-indigo-300"
                >
                  <Globe2 className="h-8 w-8 shrink-0 text-indigo-500" aria-hidden />
                  <div>
                    <p className="font-semibold text-slate-900">{country.name}</p>
                    <p className="text-sm text-slate-500">{country.code}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
