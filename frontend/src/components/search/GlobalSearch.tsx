"use client";

import Link from "next/link";
import { Globe2, Search } from "lucide-react";
import { useCountrySearch } from "@/hooks/useCountrySearch";
import type { CountrySummary } from "@/lib/types/country";

interface GlobalSearchProps {
  initialCountries: CountrySummary[];
  variant?: "default" | "hero";
}

export default function GlobalSearch({
  initialCountries,
  variant = "default",
}: GlobalSearchProps) {
  const { query, setQuery, filtered, loading } = useCountrySearch(initialCountries);
  const isHero = variant === "hero";

  return (
    <section className="relative mx-auto w-full max-w-3xl">
      <label htmlFor="global-search" className="sr-only">
        Search countries
      </label>
      <div
        className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 shadow-lg ${
          isHero
            ? "border border-white/20 bg-white/95 backdrop-blur"
            : "border border-slate-200 bg-white shadow-slate-200/60"
        }`}
      >
        <Search
          className={`h-5 w-5 shrink-0 ${isHero ? "text-indigo-500" : "text-slate-400"}`}
          aria-hidden
        />
        <input
          id="global-search"
          type="search"
          placeholder="Search country, code, or region..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500"
        />
        {loading && <span className="text-xs text-slate-500">Searching...</span>}
      </div>

      {(query.length > 0 || filtered.length > 0) && (
        <ul
          className={`mt-3 max-h-80 overflow-y-auto rounded-xl border shadow-md ${
            isHero ? "border-white/20 bg-white" : "border-slate-100 bg-white"
          }`}
        >
          {filtered.map((country) => (
            <li key={country.slug}>
              <Link
                href={`/country/${country.slug}`}
                className="flex items-center gap-3 px-4 py-3 transition hover:bg-slate-50"
              >
                <Globe2 className="h-4 w-4 text-indigo-500" aria-hidden />
                <div>
                  <p className="font-medium text-slate-900">{country.name}</p>
                  <p className="text-sm text-slate-500">
                    {country.code} · {country.region}
                  </p>
                </div>
              </Link>
            </li>
          ))}
          {!loading && filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-slate-500">No countries found.</li>
          )}
        </ul>
      )}
    </section>
  );
}
