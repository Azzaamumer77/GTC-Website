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

/**
 * Builds a factual description from the program's own fields.
 * Used only when the source (data file / CRM) has no description, so
 * every program page has useful text without inventing anything.
 */
export function describeProgram(p: Program, tuitionDisplay: string): string {
  const level = p.degree === "Associate" ? "associate-level" : p.degree.toLowerCase();
  const parts = [
    `${p.name} is a ${level} program at ${p.universityName} in ${p.city}, ${p.country}.`,
    p.language ? `It is taught in ${p.language}${p.duration ? ` and takes ${p.duration}` : ""}.` : p.duration ? `It takes ${p.duration}.` : "",
    tuitionDisplay && tuitionDisplay !== "Contact us" ? `Tuition is ${tuitionDisplay}.` : "Contact us for the current tuition fee.",
    p.scholarship ? (p.scholarshipNote ? `Scholarship: ${p.scholarshipNote}.` : "Scholarship options are available.") : "",
    p.intake?.length ? `Intakes: ${p.intake.join(" and ")}.` : "",
    "GlobeTrek Consultants can help with fees, entry requirements, your application and your visa.",
  ];
  return parts.filter(Boolean).join(" ");
}

export function normalizeProgram(p: Program): Program {
  const tuitionDisplay = formatTuition(p);
  const description = p.description?.trim() ? p.description : describeProgram(p, tuitionDisplay);
  return tuitionDisplay === p.tuitionDisplay && description === p.description
    ? p
    : { ...p, tuitionDisplay, description };
}
