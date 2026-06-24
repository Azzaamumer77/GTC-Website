import type { Metadata } from "next";
import { Suspense } from "react";
import ProgramsSearch from "@/components/programs/ProgramsSearch";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;

  /* Build a descriptive title from active filters */
  const parts: string[] = [];
  if (params.degree) parts.push(Array.isArray(params.degree) ? params.degree.join(" / ") : params.degree);
  if (params.country) parts.push(`in ${Array.isArray(params.country) ? params.country.join(", ") : params.country}`);
  if (params.q) parts.push(`"${params.q}"`);

  const title = parts.length
    ? `${parts.join(" ")} Programs — GlobeTrek Consultants`
    : "Browse Study Abroad Programs — GlobeTrek Consultants";

  const description = parts.length
    ? `Find ${parts.join(" ")} programs. Compare universities, fees, intakes, and scholarships. Free expert guidance from GlobeTrek Consultants.`
    : "Discover 60+ study abroad programs across Turkey, UK, Malaysia, Canada and Europe. Filter by degree, fee, duration, intake and more. Free consultation available.";

  return {
    title,
    description,
    alternates: { canonical: "/programs" },
    openGraph: {
      title,
      description,
      url: "/programs",
    },
  };
}

export default function ProgramsPage() {
  return (
    <Suspense>
      <ProgramsSearch />
    </Suspense>
  );
}
