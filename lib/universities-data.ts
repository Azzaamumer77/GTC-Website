import type { University } from "./types";
import { PROGRAMS } from "./programs-data";

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function deriveUniversities(): University[] {
  const map = new Map<string, University & { _count: number }>();

  for (const p of PROGRAMS) {
    const key = p.universityId;
    if (!map.has(key)) {
      map.set(key, {
        id:            key,
        slug:          slugify(p.universityName),
        name:          p.universityName,
        country:       p.country,
        city:          p.city,
        type:          "public",
        isFeatured:    p.featured,
        programsCount: 0,
        _count:        0,
      });
    }
    const uni = map.get(key)!;
    uni.programsCount++;
    uni._count++;
    if (p.featured) uni.isFeatured = true;
  }

  return Array.from(map.values())
    .map(({ _count, ...rest }) => rest)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const UNIVERSITIES: University[] = deriveUniversities();
