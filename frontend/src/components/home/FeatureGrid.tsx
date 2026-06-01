import { Briefcase, Compass, FileCheck, Globe2, Music2, Plane } from "lucide-react";

const FEATURES = [
  {
    icon: FileCheck,
    title: "Visa Policies",
    description: "Visit, work, study, entertainment, and remote-work routes with official links.",
  },
  {
    icon: Briefcase,
    title: "Jobs & Careers",
    description: "In-demand roles, job portals, and work permit rules for each country.",
  },
  {
    icon: Plane,
    title: "Travel & Tours",
    description: "Top destinations, best seasons, weather, and local travel insights.",
  },
  {
    icon: Music2,
    title: "Entertainment",
    description: "Festivals, sports, nightlife, and cultural experiences by destination.",
  },
  {
    icon: Globe2,
    title: "Languages & Religion",
    description: "Understand society, faiths, customs, and communication on the ground.",
  },
  {
    icon: Compass,
    title: "Professional Guide",
    description: "Structured, country-by-country intelligence for serious travelers and workers.",
  },
];

export default function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
        Everything you need in one place
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        VisaGlobe Hub helps you plan relocation, employment, tourism, and cultural adaptation with
        verified official resources.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition hover:border-indigo-200 hover:shadow-lg"
          >
            <feature.icon className="h-8 w-8 text-indigo-600" aria-hidden />
            <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
