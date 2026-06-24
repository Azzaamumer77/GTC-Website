"use client";

import {
  DollarSign,
  Globe,
  GraduationCap,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { ActiveFilters, DurationBracket, FeeRange } from "@/lib/types";
import {
  countActiveFilters,
  countByDurationBracket,
  countByFeeBracket,
  countByField,
  DURATION_BRACKETS,
  FEE_BRACKETS,
} from "@/lib/programs-utils";
import { COUNTRIES, DEGREES, INTAKES, LANGUAGES, PROGRAMS } from "@/lib/programs-data";
import { cn } from "@/lib/utils";

/* Pre-computed counts (static, derived from full catalog) */
const COUNTRY_COUNTS  = countByField(PROGRAMS, "country");
const DEGREE_COUNTS   = countByField(PROGRAMS, "degree");
const FEE_COUNTS      = countByFeeBracket(PROGRAMS);
const DUR_COUNTS      = countByDurationBracket(PROGRAMS);
const LANGUAGE_COUNTS = countByField(PROGRAMS, "language");

const COUNTRY_FLAGS: Record<string, string> = {
  Turkey:           "🇹🇷",
  "United Kingdom": "🇬🇧",
  Malaysia:         "🇲🇾",
  Canada:           "🇨🇦",
  Europe:           "🇪🇺",
};

const FEE_OPTIONS: { value: FeeRange; label: string }[] = [
  { value: "any",     label: "Any fee"                   },
  { value: "under5k", label: FEE_BRACKETS["under5k"].label },
  { value: "5k-10k",  label: FEE_BRACKETS["5k-10k"].label  },
  { value: "10k-20k", label: FEE_BRACKETS["10k-20k"].label },
  { value: "over20k", label: FEE_BRACKETS["over20k"].label },
];

const DURATION_OPTIONS: { value: DurationBracket; label: string }[] = [
  { value: "any",   label: "Any"                             },
  { value: "short", label: DURATION_BRACKETS["short"].label  },
  { value: "2-3y",  label: DURATION_BRACKETS["2-3y"].label   },
  { value: "4y",    label: DURATION_BRACKETS["4y"].label     },
  { value: "5plus", label: DURATION_BRACKETS["5plus"].label  },
];

type Props = {
  filters:       ActiveFilters;
  onChange:      (patch: Partial<ActiveFilters>) => void;
  onReset:       () => void;
  mobileOpen:    boolean;
  onMobileClose: () => void;
};

/* ── Section wrapper ──────────────────────────────────────────── */
function Section({
  title,
  icon,
  children,
}: {
  title:    string;
  icon?:    React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="py-5 border-b border-border last:border-0">
      <div className="flex items-center gap-2 mb-4">
        {icon && <span className="text-navy/40">{icon}</span>}
        <p className="text-xs font-bold uppercase tracking-wider text-navy/50">{title}</p>
      </div>
      {children}
    </div>
  );
}

/* ── Destination flag tiles (2-col grid) ─────────────────────── */
function DestinationGrid({
  options,
  selected,
  counts,
  onChange,
}: {
  options:  string[];
  selected: string[];
  counts?:  Record<string, number>;
  onChange: (val: string[]) => void;
}) {
  const toggle = (v: string) =>
    onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);

  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((country) => {
        const active = selected.includes(country);
        const count  = counts?.[country];
        const flag   = COUNTRY_FLAGS[country] ?? "🌍";
        const name   = country === "United Kingdom" ? "UK" : country;

        return (
          <button
            key={country}
            onClick={() => toggle(country)}
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left transition-all",
              active
                ? "bg-navy border-navy"
                : "bg-white border-border hover:border-navy/25 hover:bg-surface",
            )}
          >
            <span className="text-lg leading-none">{flag}</span>
            <span className="flex-1 min-w-0">
              <span className={cn("text-xs font-semibold block truncate", active ? "text-white" : "text-navy")}>
                {name}
              </span>
              {count !== undefined && (
                <span className={cn("text-[10px]", active ? "text-white/55" : "text-navy/35")}>
                  {count} programs
                </span>
              )}
            </span>
            {active && (
              <svg viewBox="0 0 12 12" className="w-3 h-3 flex-shrink-0 fill-none stroke-white stroke-[1.8]">
                <path d="M1.5 6l3.5 3.5 5.5-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Pill toggle multi-select (Degree, Language) ─────────────── */
function PillSelect({
  options,
  selected,
  counts,
  onChange,
}: {
  options:  string[];
  selected: string[];
  counts?:  Record<string, number>;
  onChange: (val: string[]) => void;
}) {
  const toggle = (v: string) =>
    onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = selected.includes(opt);
        const count  = counts?.[opt];
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
              active
                ? "bg-navy border-navy text-white"
                : "bg-white border-border text-navy/60 hover:border-navy/25 hover:text-navy hover:bg-surface",
            )}
          >
            {opt}
            {count !== undefined && (
              <span className={cn("text-[10px] font-normal tabular-nums", active ? "text-white/55" : "text-navy/30")}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Radio pill grid (Fee, Duration) — single-select ────────── */
function RadioPillGrid<T extends string>({
  options,
  value,
  counts,
  onChange,
}: {
  options:  { value: T; label: string }[];
  value:    T;
  counts?:  Record<string, number>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => {
        const active = value === opt.value;
        const isAny  = opt.value === "any";
        const count  = !isAny ? counts?.[opt.value] : undefined;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all text-left",
              isAny ? "col-span-2" : "",
              active
                ? "bg-navy border-navy text-white"
                : "bg-white border-border text-navy/60 hover:border-navy/25 hover:text-navy hover:bg-surface",
            )}
          >
            <span className="block leading-snug">{opt.label}</span>
            {count !== undefined && (
              <span className={cn("text-[10px] font-normal", active ? "text-white/55" : "text-navy/30")}>
                {count} programs
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ── Intake checkboxes — 2-col grid ──────────────────────────── */
function IntakeChecks({
  options,
  selected,
  onChange,
}: {
  options:  string[];
  selected: string[];
  onChange: (val: string[]) => void;
}) {
  const toggle = (v: string) =>
    onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);

  return (
    <div className="grid grid-cols-2 gap-y-2.5 gap-x-3">
      {options.map((opt) => {
        const active = selected.includes(opt);
        return (
          <label
            key={opt}
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => toggle(opt)}
          >
            <span
              className={cn(
                "w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-all",
                active ? "bg-navy border-navy" : "border-border group-hover:border-navy/30",
              )}
            >
              {active && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 fill-none stroke-white stroke-[1.8]">
                  <path d="M1.5 6l3.5 3.5 5.5-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span
              className={cn(
                "text-xs transition-colors select-none",
                active ? "text-navy font-semibold" : "text-navy/60 group-hover:text-navy",
              )}
            >
              {opt}
            </span>
          </label>
        );
      })}
    </div>
  );
}

/* ── Shared panel content ────────────────────────────────────── */
function PanelContent({ filters, onChange, onReset }: Omit<Props, "mobileOpen" | "onMobileClose">) {
  const activeCount = countActiveFilters(filters);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-navy/50" />
          <span className="font-bold text-navy text-sm">Filters</span>
          {activeCount > 0 && (
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-navy text-white text-[10px] font-bold flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="text-xs text-gtc-blue hover:text-navy font-semibold flex items-center gap-1 transition-colors"
          >
            <X size={12} /> Clear all
          </button>
        )}
      </div>

      {/* 1. University */}
      <Section title="University" icon={<Search size={13} />}>
        <div className="relative">
          <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy/35 pointer-events-none" />
          <input
            type="text"
            value={filters.university}
            onChange={(e) => onChange({ university: e.target.value, page: 1 })}
            placeholder="Search university…"
            className="w-full pl-9 pr-8 py-2.5 text-sm rounded-xl border border-border bg-white text-navy placeholder:text-navy/30 outline-none focus:border-navy/30 transition-colors"
          />
          {filters.university && (
            <button
              onClick={() => onChange({ university: "", page: 1 })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/35 hover:text-navy/60"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </Section>

      {/* 2. Destination */}
      <Section title="Destination" icon={<MapPin size={13} />}>
        <DestinationGrid
          options={COUNTRIES}
          selected={filters.countries}
          counts={COUNTRY_COUNTS}
          onChange={(v) => onChange({ countries: v, page: 1 })}
        />
      </Section>

      {/* 3. Degree Level */}
      <Section title="Degree Level" icon={<GraduationCap size={13} />}>
        <PillSelect
          options={DEGREES}
          selected={filters.degrees}
          counts={DEGREE_COUNTS}
          onChange={(v) => onChange({ degrees: v, page: 1 })}
        />
      </Section>

      {/* 4. Tuition Fee */}
      <Section title="Annual Tuition Fee" icon={<DollarSign size={13} />}>
        <RadioPillGrid
          options={FEE_OPTIONS}
          value={filters.feeRange}
          counts={FEE_COUNTS}
          onChange={(v) => onChange({ feeRange: v, page: 1 })}
        />
      </Section>

      {/* 5. Language */}
      <Section title="Language of Instruction" icon={<Globe size={13} />}>
        <PillSelect
          options={LANGUAGES}
          selected={filters.languages}
          counts={LANGUAGE_COUNTS}
          onChange={(v) => onChange({ languages: v, page: 1 })}
        />
      </Section>

      {/* 6. Intake / Start Date */}
      <Section title="Intake / Start Date">
        <IntakeChecks
          options={INTAKES}
          selected={filters.intakes}
          onChange={(v) => onChange({ intakes: v, page: 1 })}
        />
      </Section>

      {/* 7. Duration */}
      <Section title="Duration">
        <RadioPillGrid
          options={DURATION_OPTIONS}
          value={filters.durationRange}
          counts={DUR_COUNTS}
          onChange={(v) => onChange({ durationRange: v, page: 1 })}
        />
      </Section>

      {/* 8. Scholarship */}
      <Section title="Scholarship">
        <label
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onChange({ scholarship: !filters.scholarship, page: 1 })}
        >
          <span
            className={cn(
              "relative flex-shrink-0 rounded-full transition-colors",
              filters.scholarship ? "bg-teal" : "bg-border",
            )}
            style={{ width: "40px", height: "22px" }}
          >
            <span
              className={cn(
                "absolute top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-all",
                filters.scholarship ? "left-[19px]" : "left-0.5",
              )}
            />
          </span>
          <span
            className={cn(
              "text-sm select-none transition-colors",
              filters.scholarship ? "text-navy font-semibold" : "text-navy/60 group-hover:text-navy",
            )}
          >
            Scholarships only
          </span>
        </label>
      </Section>
    </>
  );
}

/* ── Export ──────────────────────────────────────────────────── */
export default function ProgramFilterPanel({
  filters,
  onChange,
  onReset,
  mobileOpen,
  onMobileClose,
}: Props) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-[272px] flex-shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
          <PanelContent filters={filters} onChange={onChange} onReset={onReset} />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <div className="relative ml-auto w-[min(340px,92vw)] h-full bg-white flex flex-col shadow-2xl">
            {/* Drawer header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-navy/50" />
                <span className="font-bold text-navy">Filter Programs</span>
              </div>
              <button
                onClick={onMobileClose}
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-navy/50 hover:text-navy hover:border-navy/20 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5">
              <PanelContent filters={filters} onChange={onChange} onReset={onReset} />
            </div>

            {/* Sticky footer */}
            <div className="p-4 border-t border-border bg-white">
              <button
                onClick={onMobileClose}
                className="w-full py-3 rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-sm transition-colors"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
