"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Clock, DollarSign, GraduationCap, MapPin, Star, X } from "lucide-react";
import type { Program } from "@/lib/types";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  programs:  Program[];
  onRemove:  (id: string) => void;
  onClear:   () => void;
};

const ROWS: { key: keyof Program | "intakeStr"; label: string; icon?: React.ReactNode }[] = [
  { key: "degree",        label: "Degree",      icon: <GraduationCap size={13} /> },
  { key: "duration",      label: "Duration",    icon: <Clock size={13} /> },
  { key: "country",       label: "Country",     icon: <MapPin size={13} /> },
  { key: "tuitionDisplay",label: "Tuition/yr",  icon: <DollarSign size={13} /> },
  { key: "language",      label: "Language",    icon: <GraduationCap size={13} /> },
  { key: "intakeStr",     label: "Intake",      icon: <Calendar size={13} /> },
  { key: "scholarship",   label: "Scholarship" },
];

function getValue(p: Program, key: string): string {
  if (key === "intakeStr") return p.intake.join(", ");
  if (key === "scholarship") return p.scholarship ? "✓ Available" : "Not listed";
  const v = (p as unknown as Record<string, unknown>)[key];
  return v != null ? String(v) : "—";
}

export default function ProgramCompareDrawer({ programs, onRemove, onClear }: Props) {
  return (
    <AnimatePresence>
      {programs.length > 0 && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 260 }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-2xl"
          style={{ maxHeight: "80vh" }}
        >
          {/* Drag handle */}
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-10 h-1 rounded-full bg-border" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="font-bold text-navy text-sm">Compare Programs</span>
              <span className="text-xs text-navy/40">({programs.length}/3 selected)</span>
            </div>
            <button onClick={onClear} className="text-xs text-navy/50 hover:text-navy flex items-center gap-1">
              <X size={12} /> Clear all
            </button>
          </div>

          {/* Scrollable table */}
          <div className="overflow-auto" style={{ maxHeight: "calc(80vh - 100px)" }}>
            <table className="w-full min-w-[480px] text-sm border-collapse">
              {/* Program headers */}
              <thead>
                <tr>
                  <td className="py-3 px-4 text-[11px] font-bold text-navy/30 uppercase tracking-widest w-28 sticky left-0 bg-white" />
                  {programs.map((p) => (
                    <th key={p.id} className="py-3 px-4 text-left font-semibold text-navy min-w-[180px] border-l border-border">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mb-2", p.universityColor)}>
                            {p.universityInitials}
                          </div>
                          <p className="text-[11px] text-navy/40">{p.universityName}</p>
                          <p className="text-sm font-bold text-navy leading-snug">{p.name}</p>
                        </div>
                        <button onClick={() => onRemove(p.id)} className="text-navy/30 hover:text-navy flex-shrink-0 mt-0.5">
                          <X size={14} />
                        </button>
                      </div>
                    </th>
                  ))}
                  {programs.length < 3 && (
                    <td className="py-3 px-4 border-l border-dashed border-border">
                      <div className="flex flex-col items-center justify-center h-16 text-navy/30 text-xs text-center gap-1">
                        <span className="text-2xl font-light">+</span>
                        <span>Add program</span>
                      </div>
                    </td>
                  )}
                </tr>
              </thead>

              {/* Comparison rows */}
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.key} className="border-t border-border hover:bg-surface transition-colors">
                    <td className="py-3 px-4 text-[11px] font-semibold text-navy/40 uppercase tracking-wide sticky left-0 bg-white flex items-center gap-1.5 whitespace-nowrap">
                      {row.icon} {row.label}
                    </td>
                    {programs.map((p) => {
                      const val = getValue(p, row.key);
                      const isScholarship = row.key === "scholarship";
                      return (
                        <td key={p.id} className="py-3 px-4 border-l border-border">
                          <span className={cn(
                            "text-sm",
                            isScholarship && p.scholarship ? "text-teal font-semibold" : "text-navy/75",
                          )}>
                            {isScholarship && p.scholarship && <Star size={10} className="inline mr-1 mb-0.5 fill-teal text-teal" />}
                            {val}
                          </span>
                        </td>
                      );
                    })}
                    {programs.length < 3 && <td className="border-l border-dashed border-border" />}
                  </tr>
                ))}

                {/* Apply row */}
                <tr className="border-t border-border bg-surface">
                  <td className="py-3 px-4 sticky left-0 bg-surface" />
                  {programs.map((p) => (
                    <td key={p.id} className="py-3 px-4 border-l border-border">
                      <Link
                        href={`/programs/${p.slug}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-bold transition-colors w-fit"
                      >
                        Apply <ArrowRight size={11} />
                      </Link>
                    </td>
                  ))}
                  {programs.length < 3 && <td className="border-l border-dashed border-border" />}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
