import type { Program } from "./types";

/**
 * Builds the human-readable tuition string.
 * Source data (and sometimes the CRM) contains a broken template literal
 * such as "\{fee}/yr" — we always rebuild it from the numeric tuitionFee.
 */
export function formatTuition(p: Pick<Program, "tuitionFee" | "tuitionDisplay">): string {
  const raw = p.tuitionDisplay ?? "";
  const broken = raw.includes("{fee}") || raw.trim() === "";
  if (!broken) return raw;
  if (!p.tuitionFee || p.tuitionFee <= 0) return "Contact us";
  return `$${Math.round(p.tuitionFee).toLocaleString("en-US")}/yr`;
}

export function normalizeProgram(p: Program): Program {
  const tuitionDisplay = formatTuition(p);
  return tuitionDisplay === p.tuitionDisplay ? p : { ...p, tuitionDisplay };
}
