import type { CountryDetail } from "@/lib/types/country";
import { Building2, Clock, Languages, MapPin, Users } from "lucide-react";
import Badge from "@/components/ui/Badge";

interface OverviewTabProps {
  country: CountryDetail;
}

export default function OverviewTab({ country }: OverviewTabProps) {
  const { profile, career, travel } = country;

  const facts = [
    { icon: MapPin, label: "Capital", value: profile.capital },
    { icon: Clock, label: "Timezone", value: profile.timezone },
    { icon: Users, label: "Population", value: profile.population },
    { icon: Building2, label: "Currency", value: profile.currency },
  ].filter((f) => f.value);

  return (
    <div className="space-y-8">
      {profile.summary && (
        <section className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-white p-6">
          <h3 className="text-lg font-semibold text-slate-900">Country Overview</h3>
          <p className="mt-3 leading-relaxed text-slate-700">{profile.summary}</p>
        </section>
      )}

      <section>
        <h3 className="text-lg font-semibold text-slate-900">Quick Facts</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-card"
            >
              <fact.icon className="h-5 w-5 text-indigo-600" aria-hidden />
              <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                {fact.label}
              </p>
              <p className="mt-1 font-semibold text-slate-900">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <Languages className="h-5 w-5 text-indigo-600" aria-hidden />
            Languages
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.languages.map((lang) => (
              <Badge key={lang} tone="indigo">
                {lang}
              </Badge>
            ))}
          </div>
        </div>

        {profile.religions && profile.religions.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card">
            <h3 className="text-lg font-semibold text-slate-900">Religions & Faith</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.religions.map((religion) => (
                <Badge key={religion} tone="violet">
                  {religion}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h3 className="text-lg font-semibold text-slate-900">At a glance</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-slate-700">
          <li>
            <strong className="text-slate-900">Visa types:</strong> {country.visa_policies.length}{" "}
            categories with official links
          </li>
          <li>
            <strong className="text-slate-900">Job portals:</strong>{" "}
            {career.top_job_portals.length} listed
          </li>
          <li>
            <strong className="text-slate-900">Top places:</strong> {travel.top_places.length}{" "}
            destinations
          </li>
          <li>
            <strong className="text-slate-900">In-demand jobs:</strong>{" "}
            {career.in_demand_jobs.length} roles highlighted
          </li>
        </ul>
      </section>
    </div>
  );
}
