import type { VisaPolicy } from "@/lib/types/country";
import { VISA_TYPE_LABELS } from "@/lib/types/country";
import ExternalLinkButton from "@/components/ui/ExternalLinkButton";
import Badge from "@/components/ui/Badge";

interface VisaTabProps {
  policies: VisaPolicy[];
}

export default function VisaTab({ policies }: VisaTabProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {policies.map((policy) => (
        <article
          key={policy.type}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <Badge>{VISA_TYPE_LABELS[policy.type]}</Badge>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            {VISA_TYPE_LABELS[policy.type]} Visa
          </h3>

          <dl className="mt-4 space-y-3 text-sm">
            {policy.fees && (
              <div>
                <dt className="font-medium text-slate-500">Fees</dt>
                <dd className="text-slate-900">{policy.fees}</dd>
              </div>
            )}
            {policy.processing_time && (
              <div>
                <dt className="font-medium text-slate-500">Processing Time</dt>
                <dd className="text-slate-900">{policy.processing_time}</dd>
              </div>
            )}
          </dl>

          <div className="mt-4">
            <h4 className="text-sm font-medium text-slate-500">Requirements</h4>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-800">
              {policy.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {policy.official_link && (
            <div className="mt-6">
              <ExternalLinkButton
                href={policy.official_link}
                label="Official Government Portal"
                variant="secondary"
              />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
