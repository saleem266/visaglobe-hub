import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import type { CountrySummary } from "@/lib/types/country";

interface CountryGridProps {
  countries: CountrySummary[];
  title?: string;
  limit?: number;
}

export default function CountryGrid({
  countries,
  title = "Explore countries",
  limit = 12,
}: CountryGridProps) {
  const visible = countries.slice(0, limit);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-slate-600">{countries.length} destinations available</p>
        </div>
        <Link
          href="/countries"
          className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          View all
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((country) => (
          <Link
            key={country.slug}
            href={`/country/${country.slug}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <Globe2
                className="h-8 w-8 text-indigo-500 transition group-hover:text-indigo-600"
                aria-hidden
              />
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {country.code}
              </span>
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{country.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{country.region}</p>
            <p className="mt-4 text-xs font-medium text-indigo-600 opacity-0 transition group-hover:opacity-100">
              View full profile →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
