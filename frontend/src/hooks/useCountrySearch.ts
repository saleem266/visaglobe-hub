"use client";

import { useEffect, useMemo, useState } from "react";
import type { CountrySummary } from "@/lib/types/country";
import { getCountries } from "@/lib/api";

function filterLocal(countries: CountrySummary[], query: string): CountrySummary[] {
  const q = query.trim().toLowerCase();
  if (!q) return countries;
  return countries.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.slug.toLowerCase().includes(q),
  );
}

export function useCountrySearch(initial: CountrySummary[] = []) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<CountrySummary[]>(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setResults(initial);
  }, [initial]);

  useEffect(() => {
    let active = true;
    const trimmed = query.trim();

    const timer = setTimeout(async () => {
      if (!trimmed) {
        setResults(initial);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const data = await getCountries(trimmed);
        if (active) setResults(data);
      } catch {
        if (active) setResults(filterLocal(initial, trimmed));
      } finally {
        if (active) setLoading(false);
      }
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query, initial]);

  const filtered = useMemo(() => results, [results]);

  return { query, setQuery, filtered, loading };
}
