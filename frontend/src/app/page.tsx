import Link from "next/link";
import GlobalSearch from "@/components/search/GlobalSearch";
import FeatureGrid from "@/components/home/FeatureGrid";
import CountryGrid from "@/components/home/CountryGrid";
import { getCountries } from "@/lib/api";
import type { CountrySummary } from "@/lib/types/country";
import { Sparkles } from "lucide-react";

export default async function HomePage() {
  let countries: CountrySummary[] = [];

  try {
    countries = await getCountries();
  } catch {
    countries = [];
  }

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.35),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(6,182,212,0.2),transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            VisaGlobe Hub
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Global Visa, Career & Travel Intelligence
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Complete country profiles: visa requirements with official links, jobs, tourism, weather,
            languages, religion, entertainment, and local culture — built for professionals.
          </p>
          <div className="mt-10 max-w-2xl">
            <GlobalSearch initialCountries={countries} variant="hero" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/countries"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-900 shadow-lg transition hover:bg-indigo-50"
            >
              Browse all countries
            </Link>
            <a
              href="#features"
              className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              See what&apos;s included
            </a>
          </div>
        </div>
      </section>

      <div id="features">
        <FeatureGrid />
      </div>

      {countries.length > 0 && <CountryGrid countries={countries} />}

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-cyan-50 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-slate-900">Planning a move or a trip?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Open any country to compare visa types, career options, and travel intelligence in one
            professional dashboard.
          </p>
        </div>
      </section>
    </main>
  );
}
