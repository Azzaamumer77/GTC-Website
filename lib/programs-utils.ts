import type { ActiveFilters, DurationBracket, FeeRange, Program, SortOption } from "./types";

/* ── Fee brackets ─────────────────────────────────────────────── */
export const FEE_BRACKETS: Record<Exclude<FeeRange, "any">, { min: number; max: number; label: string }> = {
  "under5k":  { min: 0,     max: 4999,      label: "Under $5,000"        },
  "5k-10k":   { min: 5000,  max: 9999,      label: "$5,000 – $10,000"    },
  "10k-20k":  { min: 10000, max: 19999,     label: "$10,000 – $20,000"   },
  "over20k":  { min: 20000, max: Infinity,  label: "Over $20,000"        },
};

/* ── Duration brackets ────────────────────────────────────────── */
export const DURATION_BRACKETS: Record<Exclude<DurationBracket, "any">, { min: number; max: number; label: string }> = {
  "short":  { min: 0,  max: 23,       label: "Under 2 years" },
  "2-3y":   { min: 24, max: 36,       label: "2 – 3 years"   },
  "4y":     { min: 37, max: 48,       label: "4 years"       },
  "5plus":  { min: 49, max: Infinity, label: "5+ years"      },
};

/* ── Filter ───────────────────────────────────────────────────── */
export function filterPrograms(programs: Program[], f: ActiveFilters): Program[] {
  return programs.filter((p) => {
    /* full-text */
    if (f.q) {
      const q = f.q.toLowerCase();
      const haystack = [p.name, p.universityName, p.country, p.city, p.degree, ...p.tags]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    /* country (multi) */
    if (f.countries.length && !f.countries.includes(p.country)) return false;

    /* degree (multi) */
    if (f.degrees.length && !f.degrees.includes(p.degree)) return false;

    /* university (partial text match) */
    if (f.university) {
      if (!p.universityName.toLowerCase().includes(f.university.toLowerCase())) return false;
    }

    /* fee bracket */
    if (f.feeRange !== "any") {
      const { min, max } = FEE_BRACKETS[f.feeRange];
      if (p.tuitionFee < min || p.tuitionFee > max) return false;
    }

    /* duration bracket */
    if (f.durationRange !== "any") {
      const { min, max } = DURATION_BRACKETS[f.durationRange];
      if (p.durationMonths < min || p.durationMonths > max) return false;
    }

    /* intake */
    if (f.intakes.length && !f.intakes.some((i) => p.intake.includes(i))) return false;

    /* language */
    if (f.languages.length && !f.languages.includes(p.language)) return false;

    /* scholarship */
    if (f.scholarship && !p.scholarship) return false;

    return true;
  });
}

/* ── Sort ─────────────────────────────────────────────────────── */
export function sortPrograms(programs: Program[], sort: SortOption): Program[] {
  const arr = [...programs];
  switch (sort) {
    case "fee-asc":      return arr.sort((a, b) => a.tuitionFee - b.tuitionFee);
    case "fee-desc":     return arr.sort((a, b) => b.tuitionFee - a.tuitionFee);
    case "duration-asc": return arr.sort((a, b) => a.durationMonths - b.durationMonths);
    case "name-asc":     return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "relevance":
    default:
      return arr.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
}

/* ── Paginate ─────────────────────────────────────────────────── */
export function paginate<T>(items: T[], page: number, size: number): T[] {
  return items.slice((page - 1) * size, page * size);
}

/* ── Count helpers (for filter option badges) ─────────────────── */
export function countByField(
  programs: Program[],
  field: keyof Program,
): Record<string, number> {
  return programs.reduce((acc, p) => {
    const val = String((p as unknown as Record<string, unknown>)[field] ?? "");
    acc[val] = (acc[val] ?? 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

export function countByDurationBracket(programs: Program[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const [key, bracket] of Object.entries(DURATION_BRACKETS)) {
    result[key] = programs.filter(
      (p) => p.durationMonths >= bracket.min && p.durationMonths <= bracket.max,
    ).length;
  }
  return result;
}

export function countByFeeBracket(programs: Program[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const [key, bracket] of Object.entries(FEE_BRACKETS)) {
    result[key] = programs.filter(
      (p) => p.tuitionFee >= bracket.min && p.tuitionFee <= bracket.max,
    ).length;
  }
  return result;
}

/* ── Export CSV ───────────────────────────────────────────────── */
export function exportCSV(programs: Program[], filename = "gtc-programs.csv") {
  const BOM = "﻿";
  const header = [
    "Program", "Degree", "University", "Country", "City",
    "Duration", "Language", "Tuition Fee", "Scholarship", "Intake", "URL",
  ].join(",");

  const rows = programs.map((p) =>
    [
      `"${p.name}"`,
      p.degree,
      `"${p.universityName}"`,
      p.country,
      `"${p.city}"`,
      p.duration,
      p.language,
      p.tuitionDisplay,
      p.scholarship ? "Yes" : "No",
      `"${p.intake.join(", ")}"`,
      `https://globetrekconsultants.com/programs/${p.slug}`,
    ].join(",")
  );

  const csv  = BOM + [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ── Share URL ────────────────────────────────────────────────── */
export async function shareSearch(url: string, title = "Study Programs — GlobeTrek Consultants") {
  if (navigator.share) {
    await navigator.share({ title, url });
  } else {
    await navigator.clipboard.writeText(url);
    return "copied";
  }
}

/* ── URL param helpers ────────────────────────────────────────── */
export function filtersToParams(f: ActiveFilters): URLSearchParams {
  const p = new URLSearchParams();
  if (f.q)               p.set("q",          f.q);
  if (f.countries.length)  f.countries.forEach((c) => p.append("country", c));
  if (f.degrees.length)    f.degrees.forEach((d) => p.append("degree",  d));
  if (f.university)      p.set("university", f.university);
  if (f.feeRange      !== "any") p.set("fee",      f.feeRange);
  if (f.durationRange !== "any") p.set("duration", f.durationRange);
  if (f.intakes.length)    f.intakes.forEach((i) => p.append("intake",  i));
  if (f.languages.length)  f.languages.forEach((l) => p.append("lang",   l));
  if (f.scholarship)     p.set("scholarship", "1");
  if (f.sort !== "relevance") p.set("sort", f.sort);
  if (f.page > 1)        p.set("page", String(f.page));
  if (f.view !== "grid") p.set("view", f.view);
  return p;
}

export function paramsToFilters(params: URLSearchParams): Partial<ActiveFilters> {
  return {
    q:             params.get("q")           ?? "",
    countries:     params.getAll("country"),
    degrees:       params.getAll("degree"),
    university:    params.get("university")  ?? "",
    feeRange:      (params.get("fee")        ?? "any")        as FeeRange,
    durationRange: (params.get("duration")   ?? "any")        as DurationBracket,
    intakes:       params.getAll("intake"),
    languages:     params.getAll("lang"),
    scholarship:   params.get("scholarship") === "1",
    sort:          (params.get("sort")       ?? "relevance")  as SortOption,
    page:          Number(params.get("page") ?? 1),
    view:          (params.get("view")       ?? "grid")       as "grid" | "list",
  };
}

/* ── Active filter count (badge) ──────────────────────────────── */
export function countActiveFilters(f: ActiveFilters): number {
  let n = 0;
  if (f.q)             n++;
  n += f.countries.length;
  n += f.degrees.length;
  if (f.university)    n++;
  if (f.feeRange      !== "any") n++;
  if (f.durationRange !== "any") n++;
  n += f.intakes.length;
  n += f.languages.length;
  if (f.scholarship)   n++;
  return n;
}
