import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CountryHero from "@/components/country/CountryHero";
import CountryTabs from "@/components/country/CountryTabs";
import ExternalLinkButton from "@/components/ui/ExternalLinkButton";
import { getCountry } from "@/lib/api";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const country = await getCountry(slug);
    return {
      title: `${country.profile.name} | VisaGlobe Hub`,
      description: `Visa, career, and travel intelligence for ${country.profile.name}.`,
    };
  } catch {
    return { title: "Country Not Found | VisaGlobe Hub" };
  }
}

export default async function CountryPage({ params }: PageProps) {
  const { slug } = await params;

  let country;
  try {
    country = await getCountry(slug);
  } catch {
    notFound();
  }

  const visitPolicy = country.visa_policies.find((policy) => policy.type === "visit");

  return (
    <main className="mx-auto min-h-[calc(100vh-8rem)] max-w-6xl px-4 py-10">
      <CountryHero profile={country.profile} />

      {visitPolicy?.official_link && (
        <div className="mt-6 flex justify-end">
          <ExternalLinkButton
            href={visitPolicy.official_link}
            label="Official Government Portal"
          />
        </div>
      )}

      <CountryTabs country={country} />
    </main>
  );
}
