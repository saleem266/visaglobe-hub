import type { TravelInfo } from "@/lib/types/country";
import { Music2, Sparkles } from "lucide-react";

interface CultureTabProps {
  travel: TravelInfo;
  religions?: string[];
}

export default function CultureTab({ travel, religions }: CultureTabProps) {
  const entertainment = travel.entertainment ?? [];
  const customs = travel.local_customs ?? [];

  return (
    <div className="space-y-8">
      <section>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <Music2 className="h-5 w-5 text-indigo-600" aria-hidden />
          Entertainment & Lifestyle
        </h3>
        {entertainment.length > 0 ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {entertainment.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-card"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden />
                <p className="text-sm text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500">Entertainment data coming soon.</p>
        )}
      </section>

      {religions && religions.length > 0 && (
        <section className="rounded-xl border border-violet-100 bg-violet-50/50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Religious Landscape</h3>
          <p className="mt-2 text-sm text-slate-600">
            Understanding faith communities helps with cultural respect and local etiquette.
          </p>
          <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-slate-800">
            {religions.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
      )}

      {customs.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-slate-900">Local Customs & Etiquette</h3>
          <ul className="mt-4 space-y-2">
            {customs.map((custom) => (
              <li
                key={custom}
                className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
              >
                {custom}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
