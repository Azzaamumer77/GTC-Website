"use client";

import { Bookmark, Download, LayoutGrid, LayoutList, Share2, SlidersHorizontal } from "lucide-react";
import type { ActiveFilters, SortOption, ViewMode } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  total:          number;
  filtered:       number;
  filters:        ActiveFilters;
  onChange:       (patch: Partial<ActiveFilters>) => void;
  savedCount:     number;
  onExportCSV:    () => void;
  onShare:        () => void;
  onPrint:        () => void;
  onMobileFilter: () => void;
  onViewSaved:    () => void;
  filterCount:    number;
};

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevance",    label: "Relevance"       },
  { value: "fee-asc",      label: "Fee: Low → High" },
  { value: "fee-desc",     label: "Fee: High → Low" },
  { value: "duration-asc", label: "Shortest first"  },
  { value: "name-asc",     label: "A → Z"           },
];

export default function ProgramSortBar({
  total,
  filtered,
  filters,
  onChange,
  savedCount,
  onExportCSV,
  onShare,
  onPrint,
  onMobileFilter,
  onViewSaved,
  filterCount,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
      {/* Left: count + mobile filter + saved */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Mobile filter toggle */}
        <button
          onClick={onMobileFilter}
          className="lg:hidden relative flex items-center gap-2 px-3 py-2 rounded-xl border border-border text-sm font-medium text-navy hover:border-navy/20 transition-colors"
        >
          <SlidersHorizontal size={15} />
          Filters
          {filterCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-navy text-white text-[9px] font-bold flex items-center justify-center">
              {filterCount}
            </span>
          )}
        </button>

        <p className="text-sm text-navy/60">
          <span className="font-bold text-navy">{filtered}</span>
          {filtered !== total && (
            <> of <span className="font-bold text-navy">{total}</span></>
          )}{" "}
          programs
        </p>

        {/* Saved button */}
        {savedCount > 0 && (
          <button
            onClick={onViewSaved}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gold/30 bg-gold/5 text-sm font-medium text-gold hover:bg-gold/10 transition-colors"
          >
            <Bookmark size={13} fill="currentColor" />
            Saved ({savedCount})
          </button>
        )}
      </div>

      {/* Right: sort + view + export */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Sort */}
        <div className="relative">
          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortOption, page: 1 })}
            className="appearance-none pl-3 pr-8 py-2 rounded-xl border border-border bg-white text-sm text-navy font-medium outline-none focus:border-navy/30 cursor-pointer hover:border-navy/20 transition-colors"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <svg className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-navy/40" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>

        {/* View mode */}
        <div className="flex items-center border border-border rounded-xl overflow-hidden">
          {(["grid", "list"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => onChange({ view: v })}
              aria-label={v === "grid" ? "Grid view" : "List view"}
              className={cn(
                "w-9 h-9 flex items-center justify-center transition-colors",
                filters.view === v ? "bg-navy text-white" : "bg-white text-navy/40 hover:text-navy/70",
              )}
            >
              {v === "grid" ? <LayoutGrid size={15} /> : <LayoutList size={15} />}
            </button>
          ))}
        </div>

        {/* Export / Share dropdown */}
        <div className="relative group">
          <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-white text-sm font-medium text-navy/60 hover:text-navy hover:border-navy/20 transition-colors">
            <Download size={15} /> Export
          </button>
          <div className="absolute right-0 top-full mt-1.5 z-30 w-44 bg-white border border-border rounded-xl shadow-xl py-1 hidden group-hover:block">
            <button
              onClick={onExportCSV}
              className="w-full text-left px-4 py-2.5 text-sm text-navy hover:bg-surface flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-green-600" aria-hidden>
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                <polyline points="14 2 14 8 20 8" stroke="white" strokeWidth="1.5" fill="none"/>
              </svg>
              Export CSV
            </button>
            <button
              onClick={onPrint}
              className="w-full text-left px-4 py-2.5 text-sm text-navy hover:bg-surface flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-red-500" aria-hidden>
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                <polyline points="14 2 14 8 20 8" stroke="white" strokeWidth="1.5" fill="none"/>
              </svg>
              Export PDF
            </button>
            <button
              onClick={onShare}
              className="w-full text-left px-4 py-2.5 text-sm text-navy hover:bg-surface flex items-center gap-2"
            >
              <Share2 size={14} /> Share Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
