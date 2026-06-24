import type { Metadata } from "next";
import { Suspense } from "react";
import UniversitySearch from "@/components/universities/UniversitySearch";
import { fetchPrograms } from "@/lib/api";

export const metadata: Metadata = {
  title: "Partner Universities — GlobeTrek Consultants",
  description:
    "Explore our network of 20+ partner universities across Turkey, UK, Malaysia, Canada, and Europe. Find the right university for your academic goals.",
  alternates: { canonical: "/universities" },
};

export default async function UniversitiesPage() {
  const programs = await fetchPrograms();
  return (
    <Suspense>
      <UniversitySearch programs={programs} />
    </Suspense>
  );
}
