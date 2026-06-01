"use client";

import { useState } from "react";
import type { CountryDetail } from "@/lib/types/country";
import OverviewTab from "./OverviewTab";
import VisaTab from "./VisaTab";
import JobsTab from "./JobsTab";
import TravelTab from "./TravelTab";
import CultureTab from "./CultureTab";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "visa", label: "Visa & Entry" },
  { id: "jobs", label: "Jobs & Careers" },
  { id: "travel", label: "Travel & Tours" },
  { id: "culture", label: "Culture & Entertainment" },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface CountryTabsProps {
  country: CountryDetail;
}

export default function CountryTabs({ country }: CountryTabsProps) {
  const [active, setActive] = useState<TabId>("overview");

  return (
    <section className="mt-8">
      <nav
        aria-label="Country sections"
        className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
              active === tab.id
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="mt-6">
        {active === "overview" && <OverviewTab country={country} />}
        {active === "visa" && <VisaTab policies={country.visa_policies} />}
        {active === "jobs" && <JobsTab career={country.career} />}
        {active === "travel" && <TravelTab travel={country.travel} />}
        {active === "culture" && (
          <CultureTab travel={country.travel} religions={country.profile.religions} />
        )}
      </div>
    </section>
  );
}
