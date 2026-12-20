"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { fetchPrograms } from "@/lib/api";
import { DEFAULT_FILTERS, PAGE_SIZE, type ActiveFilters, type Program } from "@/lib/types";
import {
  countActiveFilters,
  exportCSV,
  filterPrograms,
  filtersToParams,
  paramsToFilters,
  shareSearch,
  sortPrograms,
} from "@/lib/programs-utils";
import ProgramFilterPanel   from "./ProgramFilterPanel";
import ProgramSortBar       from "./ProgramSortBar";
import ProgramCard          from "./ProgramCard";
import ProgramCompareDrawer from "./ProgramCompareDrawer";
import ProgramSavedDrawer   from "./ProgramSavedDrawer";
import ProgramLoadMore      from "./ProgramLoadMore";
import { cn } from "@/lib/utils";

/* ── Skeleton card ──────────────────────────────────────────────── */
function SkeletonCard({ view }: { view: "grid" | "list" }) {
  if (view === "list") {
    return (
      <div className="bg-white border border-border rounded-2xl p-5 flex gap-5 animate-pulse">
        <div className="w-14 h-14 rounded-xl bg-border flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-3 bg-border rounded w-1/3" />
          <div className="h-4 bg-border rounded w-2/3" />
          <div className="h-3 bg-border rounded w-1/2" />
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white border border-border rounded-2xl p-5 space-y-4 animate-pulse">
      <div className="flex gap-3">
        <div className="w-11 h-11 rounded-xl bg-border flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 bg-border rounded w-3/4" />
          <div className="h-3 bg-border rounded w-1/2" />
        </div>
      </div>
      <div className="h-4 bg-border rounded" />
      <div className="h-4 bg-border rounded w-3/4" />
      <div className="grid grid-cols-2 gap-3">
        <div className="h-3 bg-border rounded" />
        <div className="h-3 bg-border rounded" />
        <div className="h-3 bg-border rounded" />
        <div className="h-3 bg-border rounded" />
      </div>
    </div>
  );
}

/* ── Empty state ────────────────────────────────────────────────── */
function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mx-auto mb-5">
        <Search size={24} className="text-navy/30" />
      </div>
      <h3 className="font-bold text-navy text-lg mb-2">No programs found</h3>
      <p className="text-sm text-navy/50 max-w-xs mx-auto mb-6">
        Try adjusting your filters or search terms to find more programs.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-2.5 rounded-xl bg-navy text-white font-semibold text-sm hover:bg-navy-dark transition-colors"
      >
        Clear all filters
      </button>
    </div>
  );
}

export default function ProgramsSearch() {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const [mounted,      setMounted]      = useState(false);
  const [programs,     setPrograms]     = useState<Program[]>([]);
  const [filters,      setFilters]      = useState<ActiveFilters>({ ...DEFAULT_FILTERS });
  const [compareList,  setCompareList]  = useState<Program[]>([]);
  const [savedIds,     setSavedIds]     = useState<Set<string>>(new Set());
  const [savedOpen,    setSavedOpen]    = useState(false);
  const [mobileFilter, setMobileFilter] = useState(false);
  const [shareToast,   setShareToast]   = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const shareTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── Bootstrap from URL params + fetch live programs ────────── */
  useEffect(() => {
    const fromUrl = paramsToFilters(searchParams as unknown as URLSearchParams);
    // Intentional one-time bootstrap from the URL on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilters((f) => ({ ...f, ...fromUrl }));
    fetchPrograms().then((p) => { setPrograms(p); setMounted(true); });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Load saved IDs from localStorage ──────────────────────── */
  useEffect(() => {
    try {
      const raw = localStorage.getItem("gtc_saved_programs");
      // Intentional: hydrate from localStorage after mount (SSR has no storage).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setSavedIds(new Set(JSON.parse(raw) as string[]));
    } catch { /* ignore */ }
  }, []);

  /* ── Update filters (pure state update — no side effects in render) ── */
  const updateFilters = useCallback((patch: Partial<ActiveFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
  }, []);

  /* ── Sync filters → URL (runs after render, never during it) ───── */
  useEffect(() => {
    if (!mounted) return;
    const qs = filtersToParams(filters).toString();
    router.replace(qs ? `/programs?${qs}` : "/programs", { scroll: false });
  }, [filters, mounted, router]);

  /* ── Derived: filter → sort → paginate ─────────────────────── */
  const allFiltered = useMemo(() => {
    const f = filterPrograms(programs, filters);
    return sortPrograms(f, filters.sort);
  }, [programs, filters]);

  /* "Load more": `page` = number of 18-card batches revealed so far */
  const pageItems = useMemo(
    () => allFiltered.slice(0, Math.max(1, filters.page) * PAGE_SIZE),
    [allFiltered, filters.page],
  );

  /* ── Saved programs list ────────────────────────────────────── */
  const savedPrograms = useMemo(
    () => programs.filter((p) => savedIds.has(p.id)),
    [savedIds, programs],
  );

  /* ── Compare handlers ───────────────────────────────────────── */
  const toggleCompare = useCallback((p: Program) => {
    setCompareList((prev) => {
      if (prev.find((x) => x.id === p.id)) return prev.filter((x) => x.id !== p.id);
      if (prev.length >= 3) return prev;
      return [...prev, p];
    });
  }, []);

  /* ── Save handlers ──────────────────────────────────────────── */
  const toggleSave = useCallback((p: Program) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(p.id)) next.delete(p.id); else next.add(p.id);
      try { localStorage.setItem("gtc_saved_programs", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      try { localStorage.setItem("gtc_saved_programs", JSON.stringify([...next])); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const clearSaved = useCallback(() => {
    setSavedIds(new Set());
    try { localStorage.removeItem("gtc_saved_programs"); } catch { /* ignore */ }
  }, []);

  /* ── Export handlers ────────────────────────────────────────── */
  const handleExportCSV = useCallback(() => exportCSV(allFiltered), [allFiltered]);
  const handlePrint     = useCallback(() => window.print(), []);
  const handleShare     = useCallback(async () => {
    await shareSearch(window.location.href);
    setShareToast(true);
    if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
    shareTimerRef.current = setTimeout(() => setShareToast(false), 2500);
  }, []);

  const filterCount = countActiveFilters(filters);

  /* ── Print-only CSS ─────────────────────────────────────────── */
  useEffect(() => {
    const style = document.createElement("style");
    style.id    = "gtc-print-styles";
    style.textContent = `
      @media print {
        body > *:not(main) { display: none !important; }
        header, footer, nav, aside, [data-noprint] { display: none !important; }
        main { padding: 0 !important; }
        article { break-inside: avoid; border: 1px solid #ccc !important; margin-bottom: 8px !important; }
      }
    `;
    document.head.appendChild(style);
    return () => document.getElementById("gtc-print-styles")?.remove();
  }, []);

  return (
    <>
      {/* ── Page header ─────────────────────────────────────────── */}
      <div className="bg-navy-gradient py-10 lg:py-14">
        <div className="container-gtc">
          <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">Program Discovery</p>
          <h1
            className="font-display font-bold text-white mb-3 leading-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Find Your Perfect Program
          </h1>
          <p className="text-white/50 text-[15px] max-w-lg mb-8 leading-relaxed">
            Browse {mounted ? programs.length.toLocaleString("en-US") : "1,000"}+ programs at universities in Turkey. Filter, compare, and apply — all in one place.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl">
            <div className="flex items-stretch bg-white rounded-2xl shadow-2xl shadow-black/30 overflow-hidden ring-2 ring-transparent focus-within:ring-gold/40 transition-all">
              <div className="flex items-center gap-3 flex-1 px-5 py-3.5">
                <Search size={18} className="text-navy/35 flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={filters.q}
                  onChange={(e) => updateFilters({ q: e.target.value, page: 1 })}
                  placeholder="Search programs, universities, destinations…"
                  className="flex-1 bg-transparent text-navy placeholder:text-navy/35 outline-none text-[15px] [&::-ms-clear]:hidden [&::-webkit-search-cancel-button]:hidden"
                  autoComplete="off"
                />
                {filters.q && (
                  <button
                    onClick={() => updateFilters({ q: "", page: 1 })}
                    className="text-navy/30 hover:text-navy/60 transition-colors"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
              <button
                onClick={() => searchInputRef.current?.focus()}
                className="px-7 bg-gold hover:bg-gold-light text-white font-bold text-sm transition-colors whitespace-nowrap flex items-center border-l border-gold/30"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Quick-filter strip ───────────────────────────────────── */}
      <div className="bg-white border-b border-border sticky top-0 z-20 shadow-sm">
        <div className="container-gtc py-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {/* Destination chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-navy/35 mr-1 hidden sm:inline">Destination</span>
              {[
                { label: "🇹🇷 Turkey",   country: "Turkey"         },
                { label: "🇬🇧 UK",        country: "United Kingdom" },
                { label: "🇲🇾 Malaysia",  country: "Malaysia"       },
                { label: "🇨🇦 Canada",    country: "Canada"         },
                { label: "🇪🇺 Europe",    country: "Europe"         },
              ].map((chip) => {
                const isActive = filters.countries.includes(chip.country);
                return (
                  <button
                    key={chip.label}
                    onClick={() => updateFilters({
                      countries: isActive
                        ? filters.countries.filter((c) => c !== chip.country)
                        : [...filters.countries, chip.country],
                      page: 1,
                    })}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold border transition-all",
                      isActive
                        ? "bg-navy border-navy text-white shadow-sm"
                        : "bg-surface border-border text-navy/65 hover:border-navy/30 hover:text-navy",
                    )}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-5 bg-border flex-shrink-0" />

            {/* Level + scholarship chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-navy/35 mr-1 hidden sm:inline">Level</span>
              {[
                { label: "Bachelor", degree: "Bachelor", color: "bg-blue-50 border-blue-200 text-blue-700 hover:border-blue-400" },
                { label: "Master",   degree: "Master",   color: "bg-teal-50 border-teal-200 text-teal-700 hover:border-teal-400" },
                { label: "PhD",      degree: "PhD",      color: "bg-purple-50 border-purple-200 text-purple-700 hover:border-purple-400" },
              ].map((chip) => {
                const isActive = filters.degrees.includes(chip.degree);
                return (
                  <button
                    key={chip.label}
                    onClick={() => updateFilters({
                      degrees: isActive
                        ? filters.degrees.filter((d) => d !== chip.degree)
                        : [...filters.degrees, chip.degree],
                      page: 1,
                    })}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-semibold border transition-all",
                      isActive ? "bg-navy border-navy text-white shadow-sm" : chip.color,
                    )}
                  >
                    {chip.label}
                  </button>
                );
              })}
              <button
                onClick={() => updateFilters({ scholarship: !filters.scholarship, page: 1 })}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold border transition-all",
                  filters.scholarship
                    ? "bg-gold border-gold text-white shadow-sm"
                    : "bg-amber-50 border-amber-200 text-amber-700 hover:border-amber-400",
                )}
              >
                ⭐ Scholarship
              </button>
            </div>

            {/* Clear */}
            {filterCount > 0 && (
              <button
                onClick={resetFilters}
                className="ml-auto flex items-center gap-1 text-xs font-semibold text-navy/40 hover:text-navy transition-colors"
              >
                <X size={11} /> Clear ({filterCount})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Main content ────────────────────────────────────────── */}
      <div className="container-gtc container-gtc-wide py-8">
        <div className="flex gap-8">

          {/* Filter sidebar */}
          <ProgramFilterPanel
            filters={filters}
            onChange={updateFilters}
            onReset={resetFilters}
            mobileOpen={mobileFilter}
            onMobileClose={() => setMobileFilter(false)}
          />

          {/* Results area */}
          <div className="flex-1 min-w-0">
            {/* Sort bar */}
            <ProgramSortBar
              total={programs.length}
              filtered={allFiltered.length}
              filters={filters}
              onChange={updateFilters}
              savedCount={savedIds.size}
              onExportCSV={handleExportCSV}
              onShare={handleShare}
              onPrint={handlePrint}
              onMobileFilter={() => setMobileFilter(true)}
              onViewSaved={() => setSavedOpen(true)}
              filterCount={filterCount}
            />

            {/* Active filter chips */}
            {filterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-5 -mt-1">
                {filters.countries.map((c) => (
                  <FilterChip key={c} label={c} onRemove={() => updateFilters({ countries: filters.countries.filter((x) => x !== c), page: 1 })} />
                ))}
                {filters.degrees.map((d) => (
                  <FilterChip key={d} label={d} onRemove={() => updateFilters({ degrees: filters.degrees.filter((x) => x !== d), page: 1 })} />
                ))}
                {filters.university && (
                  <FilterChip label={`University: ${filters.university}`} onRemove={() => updateFilters({ university: "", page: 1 })} />
                )}
                {filters.feeRange !== "any" && (
                  <FilterChip label={`Fee: ${filters.feeRange}`} onRemove={() => updateFilters({ feeRange: "any", page: 1 })} />
                )}
                {filters.durationRange !== "any" && (
                  <FilterChip label={`Duration: ${filters.durationRange}`} onRemove={() => updateFilters({ durationRange: "any", page: 1 })} />
                )}
                {filters.intakes.map((i) => (
                  <FilterChip key={i} label={i} onRemove={() => updateFilters({ intakes: filters.intakes.filter((x) => x !== i), page: 1 })} />
                ))}
                {filters.languages.map((l) => (
                  <FilterChip key={l} label={l} onRemove={() => updateFilters({ languages: filters.languages.filter((x) => x !== l), page: 1 })} />
                ))}
                {filters.scholarship && (
                  <FilterChip label="Scholarship only" onRemove={() => updateFilters({ scholarship: false, page: 1 })} />
                )}
              </div>
            )}

            {/* Grid / List */}
            {!mounted ? (
              <div className={cn(
                "gap-5",
                filters.view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                  : "flex flex-col",
              )}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <SkeletonCard key={i} view={filters.view} />
                ))}
              </div>
            ) : pageItems.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <div className={cn(
                "gap-5",
                filters.view === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                  : "flex flex-col",
              )}>
                {pageItems.map((p) => (
                  <ProgramCard
                    key={p.id}
                    program={p}
                    view={filters.view}
                    isSaved={savedIds.has(p.id)}
                    isCompared={!!compareList.find((x) => x.id === p.id)}
                    compareCount={compareList.length}
                    onSave={toggleSave}
                    onCompare={toggleCompare}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {mounted && (
              <ProgramLoadMore
                shown={pageItems.length}
                total={allFiltered.length}
                step={PAGE_SIZE}
                onLoadMore={() => updateFilters({ page: filters.page + 1 })}
              />
            )}
          </div>
        </div>
      </div>

      {/* Compare drawer */}
      <ProgramCompareDrawer
        programs={compareList}
        onRemove={(id) => setCompareList((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setCompareList([])}
      />

      {/* Saved programs drawer */}
      <ProgramSavedDrawer
        programs={savedPrograms}
        isOpen={savedOpen}
        onClose={() => setSavedOpen(false)}
        onRemove={removeSaved}
        onClear={() => { clearSaved(); setSavedOpen(false); }}
      />

      {/* Share toast */}
      {shareToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[55] px-5 py-3 rounded-xl bg-navy text-white text-sm font-medium shadow-xl">
          Link copied to clipboard!
        </div>
      )}
    </>
  );
}

/* ── Active filter chip ─────────────────────────────────────────── */
function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/8 border border-navy/12 text-xs font-medium text-navy/70">
      {label}
      <button
        onClick={onRemove}
        className="text-navy/40 hover:text-navy transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X size={11} />
      </button>
    </span>
  );
}
