import type { TravelInfo } from "@/lib/types/country";
import { CloudSun, MapPin, CalendarDays } from "lucide-react";

interface TravelTabProps {
  travel: TravelInfo;
}

export default function TravelTab({ travel }: TravelTabProps) {
  const weather = travel.weather_metrics;

  return (
    <div className="space-y-8">
      <section>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <MapPin className="h-5 w-5 text-indigo-600" aria-hidden />
          Top Places to Visit
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {travel.top_places.map((place) => (
            <article
              key={place.name}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-indigo-200"
            >
              <h4 className="font-semibold text-slate-900">{place.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{place.description}</p>
            </article>
          ))}
        </div>
      </section>

      {travel.best_time_to_visit && (
        <section className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <CalendarDays className="h-5 w-5 text-indigo-600" aria-hidden />
            Best Time to Visit
          </h3>
          <p className="mt-3 text-slate-700">{travel.best_time_to_visit}</p>
        </section>
      )}

      {weather && (
        <section>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
            <CloudSun className="h-5 w-5 text-indigo-600" aria-hidden />
            Weather Overview
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {weather.avg_temp_c != null && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-card">
                <p className="text-sm text-slate-500">Avg. Temperature</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{weather.avg_temp_c}°C</p>
              </div>
            )}
            {weather.rainy_days_per_year != null && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-card">
                <p className="text-sm text-slate-500">Rainy Days / Year</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {weather.rainy_days_per_year}
                </p>
              </div>
            )}
            {weather.climate_summary && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card sm:col-span-1">
                <p className="text-sm text-slate-500">Climate</p>
                <p className="mt-2 text-sm text-slate-800">{weather.climate_summary}</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
