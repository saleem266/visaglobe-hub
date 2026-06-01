import type { CareerInfo } from "@/lib/types/country";
import ExternalLinkButton from "@/components/ui/ExternalLinkButton";
import Badge from "@/components/ui/Badge";

interface JobsTabProps {
  career: CareerInfo;
}

export default function JobsTab({ career }: JobsTabProps) {
  return (
    <div className="space-y-8">
      <section>
        <h3 className="text-lg font-semibold text-slate-900">In-Demand Jobs</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {career.in_demand_jobs.map((job) => (
            <Badge key={job} tone="emerald">
              {job}
            </Badge>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-slate-900">Top Job Portals</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {career.top_job_portals.map((portal) => (
            <article
              key={portal.url}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h4 className="font-semibold text-slate-900">{portal.name}</h4>
              {portal.description && (
                <p className="mt-2 text-sm text-slate-600">{portal.description}</p>
              )}
              <div className="mt-4">
                <ExternalLinkButton href={portal.url} label="Visit Portal" variant="secondary" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {career.work_permit_rules && (
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h3 className="text-lg font-semibold text-slate-900">Work Permit Rules</h3>
          <p className="mt-3 text-slate-700">{career.work_permit_rules.summary}</p>
          <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-slate-800">
            {career.work_permit_rules.eligibility.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {career.work_permit_rules.official_link && (
            <div className="mt-6">
              <ExternalLinkButton
                href={career.work_permit_rules.official_link}
                label="Official Work Permit Info"
              />
            </div>
          )}
        </section>
      )}
    </div>
  );
}
