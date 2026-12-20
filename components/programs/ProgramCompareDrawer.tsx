"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Building2, Calendar, ChevronDown, ChevronUp, Clock, DollarSign,
  GraduationCap, Languages, MapPin, Star, Trash2, X,
} from "lucide-react";
import type { Program } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  programs:  Program[];
  onRemove:  (id: string) => void;
  onClear:   () => void;
};

const MAX = 3;

type RowKey = "university" | "degree" | "duration" | "city" | "tuition" | "language" | "intake" | "scholarship";

const ROWS: { key: RowKey; label: string; icon: React.ReactNode }[] = [
  { key: "university",  label: "University",  icon: <Building2 size={13} /> },
  { key: "degree",      label: "Degree",      icon: <GraduationCap size={13} /> },
  { key: "duration",    label: "Duration",    icon: <Clock size={13} /> },
  { key: "city",        label: "City",        icon: <MapPin size={13} /> },
  { key: "tuition",     label: "Tuition",     icon: <DollarSign size={13} /> },
  { key: "language",    label: "Language",    icon: <Languages size={13} /> },
  { key: "intake",      label: "Intake",      icon: <Calendar size={13} /> },
  { key: "scholarship", label: "Scholarship", icon: <Star size={13} /> },
];

function getValue(p: Program, key: RowKey): string {
  switch (key) {
    case "university":  return p.universityName || "—";
    case "degree":      return p.degree || "—";
    case "duration":    return p.duration || "—";
    case "city":        return [p.city, p.country].filter(Boolean).join(", ") || "—";
    case "tuition":     return p.tuitionDisplay || "—";
    case "language":    return p.language || "—";
    case "intake":      return p.intake?.length ? p.intake.join(", ") : "—";
    case "scholarship": return p.scholarship ? (p.scholarshipNote || "Available") : "Not listed";
  }
}

/** Index of the cheapest numeric tuition among the programs (for a "Lowest" hint). */
function cheapestId(programs: Program[]): string | null {
  const priced = programs.filter((p) => p.tuitionFee > 0);
  if (priced.length < 2) return null;
  return priced.reduce((a, b) => (b.tuitionFee < a.tuitionFee ? b : a)).id;
}

export default function ProgramCompareDrawer({ programs, onRemove, onClear }: Props) {
  /*
   * "Closed" means minimised to a small bar (selection is kept).
   * It remembers *which* programs were selected when it was closed, so any
   * change to the selection (add / remove) automatically re-opens the drawer.
   */
  const [closedFor, setClosedFor] = useState<string | null>(null);
  const count     = programs.length;
  const selection = programs.map((p) => p.id).join(",");
  const minimised = closedFor === selection;
  const cheapest  = cheapestId(programs);

  const close = () => setClosedFor(selection);
  const open  = () => setClosedFor(null);

  /* Escape closes the drawer */
  useEffect(() => {
    if (count === 0 || minimised) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setClosedFor(selection); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, minimised, selection]);

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          key="compare-drawer"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 260 }}
          /* z-[60]: above the floating chat / WhatsApp buttons (z-50) */
          className="fixed bottom-0 left-0 right-0 z-[60] bg-white border-t border-border shadow-2xl"
          role="dialog"
          aria-label="Compare programs"
        >
          {/* ── Header bar (always visible) ───────────────────────── */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-border">
            <button
              type="button"
              onClick={minimised ? open : close}
              aria-expanded={!minimised}
              className="flex items-center gap-2 text-left min-w-0"
            >
              <span className="font-bold text-navy text-sm">Compare Programs</span>
              <span className="text-xs text-navy/50 whitespace-nowrap">({count}/{MAX} selected)</span>
              {minimised
                ? <ChevronUp size={16} className="text-navy/50 flex-shrink-0" />
                : <ChevronDown size={16} className="text-navy/50 flex-shrink-0" />}
            </button>

            <div className="flex items-center gap-2 flex-shrink-0">
              {minimised && count >= 2 && (
                <button
                  type="button"
                  onClick={open}
                  className="px-4 py-1.5 rounded-lg bg-gold hover:bg-gold-light text-white text-xs font-bold transition-colors"
                >
                  Compare now
                </button>
              )}
              <button
                type="button"
                onClick={onClear}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-navy/60 hover:text-navy hover:border-navy/20 transition-colors"
              >
                <Trash2 size={12} /> Clear all
              </button>
              <button
                type="button"
                onClick={minimised ? open : close}
                aria-label={minimised ? "Open comparison" : "Close comparison"}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-navy/60 hover:text-navy hover:bg-surface transition-colors"
              >
                {minimised ? <ChevronUp size={16} /> : <X size={16} />}
              </button>
            </div>
          </div>

          {/* ── Body (hidden when minimised) ──────────────────────── */}
          {!minimised && (
            <div className="overflow-auto" style={{ maxHeight: "min(60vh, 520px)" }}>
              {count < 2 && (
                <p className="px-5 py-3 text-xs text-gtc-blue bg-gtc-blue/5 border-b border-border">
                  Select at least one more program (up to {MAX}) to see a side-by-side comparison.
                </p>
              )}

              <table className="w-full min-w-[520px] text-sm border-collapse">
                <thead>
                  <tr>
                    <th scope="col" className="w-28 sticky left-0 bg-white z-10" />
                    {programs.map((p) => (
                      <th
                        key={p.id}
                        scope="col"
                        className="py-3 px-4 text-left font-semibold text-navy min-w-[190px] border-l border-border align-top"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mb-2", p.universityColor)}>
                              {p.universityInitials}
                            </div>
                            <p className="text-sm font-bold text-navy leading-snug">{p.name}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(p.id)}
                            aria-label={`Remove ${p.name} from comparison`}
                            title="Remove from comparison"
                            className="text-navy/30 hover:text-navy flex-shrink-0 mt-0.5"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      </th>
                    ))}
                    {count < MAX && (
                      <th scope="col" className="py-3 px-4 border-l border-dashed border-border align-middle min-w-[150px]">
                        <button
                          type="button"
                          onClick={close}
                          className="w-full flex flex-col items-center justify-center h-16 text-navy/40 hover:text-gtc-blue text-xs text-center gap-1 font-normal"
                        >
                          <span className="text-2xl font-light leading-none">+</span>
                          <span>Add program</span>
                        </button>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.key} className="border-t border-border hover:bg-surface transition-colors">
                      <th
                        scope="row"
                        className="py-3 px-4 text-left text-[11px] font-semibold text-navy/45 uppercase tracking-wide sticky left-0 bg-white whitespace-nowrap"
                      >
                        <span className="inline-flex items-center gap-1.5">{row.icon} {row.label}</span>
                      </th>
                      {programs.map((p) => {
                        const val = getValue(p, row.key);
                        const good =
                          (row.key === "scholarship" && p.scholarship) ||
                          (row.key === "tuition" && p.id === cheapest);
                        return (
                          <td key={p.id} className="py-3 px-4 border-l border-border align-top">
                            <span className={cn("text-sm", good ? "text-teal font-semibold" : "text-navy/75")}>
                              {val}
                            </span>
                            {row.key === "tuition" && p.id === cheapest && (
                              <span className="ml-2 text-[10px] font-bold uppercase text-teal">Lowest</span>
                            )}
                          </td>
                        );
                      })}
                      {count < MAX && <td className="border-l border-dashed border-border" />}
                    </tr>
                  ))}

                  <tr className="border-t border-border bg-surface">
                    <th scope="row" className="sticky left-0 bg-surface" />
                    {programs.map((p) => (
                      <td key={p.id} className="py-3 px-4 border-l border-border">
                        <Link
                          href={`/programs/${p.slug}`}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-bold transition-colors w-fit"
                        >
                          View &amp; Apply <ArrowRight size={11} />
                        </Link>
                      </td>
                    ))}
                    {count < MAX && <td className="border-l border-dashed border-border" />}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
