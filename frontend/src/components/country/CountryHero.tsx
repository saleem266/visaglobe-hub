import type { CountryProfile } from "@/lib/types/country";
import Badge from "@/components/ui/Badge";
import { MapPin } from "lucide-react";

interface CountryHeroProps {
  profile: CountryProfile;
}

export default function CountryHero({ profile }: CountryHeroProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-indigo-50/30 to-cyan-50/20 p-6 shadow-card sm:p-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Badge tone="indigo">{profile.region}</Badge>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {profile.name}
          </h1>
          {profile.summary && (
            <p className="mt-4 text-base leading-relaxed text-slate-600">{profile.summary}</p>
          )}
          <p className="mt-4 text-sm text-slate-600">
            {profile.languages.join(" · ")}
            {profile.currency && ` · ${profile.currency}`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          {profile.capital && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-medium text-slate-700 ring-1 ring-slate-200">
              <MapPin className="h-4 w-4 text-indigo-500" aria-hidden />
              {profile.capital}
            </span>
          )}
          <span className="rounded-full bg-white px-3 py-1.5 font-medium text-slate-700 ring-1 ring-slate-200">
            {profile.code}
          </span>
        </div>
      </div>
    </section>
  );
}
