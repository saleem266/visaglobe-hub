import type { CountryDetail, CountrySummary } from "@/lib/types/country";

/** Server-side: direct to FastAPI. Browser: same-origin proxy via next.config rewrites. */
function getApiBase(): string {
  if (typeof window !== "undefined") {
    return "/api";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8001/api";
}

async function fetchJson<T>(
  path: string,
  options?: { revalidate?: number | false },
): Promise<T> {
  const isServer = typeof window === "undefined";
  const res = await fetch(`${getApiBase()}${path}`, {
    next: isServer && options?.revalidate !== false ? { revalidate: options?.revalidate ?? 300 } : undefined,
    cache: isServer && options?.revalidate === false ? "no-store" : undefined,
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export function getCountries(q?: string): Promise<CountrySummary[]> {
  const query = q ? `?q=${encodeURIComponent(q)}` : "";
  return fetchJson<CountrySummary[]>(`/countries${query}`, { revalidate: false });
}

export function getCountry(slug: string): Promise<CountryDetail> {
  return fetchJson<CountryDetail>(`/countries/${slug}`, { revalidate: false });
}
