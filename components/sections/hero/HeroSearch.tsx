"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fetchPrograms } from "@/lib/api";
import type { Program } from "@/lib/types";

const QUICK_FILTERS = [
  { label: "Turkey",   emoji: "🇹🇷", q: "Turkey",   route: "/programs?country=Turkey" },
  { label: "UK",       emoji: "🇬🇧", q: "UK",       route: "/programs?country=United+Kingdom" },
  { label: "Malaysia", emoji: "🇲🇾", q: "Malaysia", route: "/programs?country=Malaysia" },
  { label: "Bachelor", emoji: "📚",   q: "Bachelor", route: "/programs?degree=Bachelor" },
  { label: "Master",   emoji: "🎓",   q: "Master",   route: "/programs?degree=Master" },
  { label: "English",  emoji: "🌐",   q: "English",  route: "/programs?language=English" },
];

const MAX_RESULTS = 6;

/* Live match across University, Program, Degree and Country */
function matchPrograms(programs: Program[], query: string): Program[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return programs
    .filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.universityName.toLowerCase().includes(q) ||
      p.degree.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q),
    )
    .slice(0, MAX_RESULTS);
}

const DEGREE_COLOUR: Record<string, string> = {
  Bachelor: "bg-gtc-blue/15 text-sky-200",
  Master:   "bg-teal/20     text-teal-100",
  PhD:      "bg-purple-500/20 text-purple-100",
  Diploma:  "bg-gold/20     text-gold",
};

export default function HeroSearch() {
  const router = useRouter();
  const [query,       setQuery]       = useState("");
  const [focused,     setFocused]     = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [programs,    setPrograms]    = useState<Program[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef  = useRef<HTMLDivElement>(null);

  /* Load live programs from the backend once */
  useEffect(() => {
    let alive = true;
    fetchPrograms().then((p) => { if (alive) setPrograms(p); });
    return () => { alive = false; };
  }, []);

  const results  = useMemo(() => matchPrograms(programs, query), [programs, query]);
  const showDrop = focused && query.trim().length > 0;

  /* close on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setFocused(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && results[activeIndex]) {
        gotoProgram(results[activeIndex]);
      } else {
        doSearch();
      }
    } else if (e.key === "Escape") {
      setFocused(false);
      setActiveIndex(-1);
    }
  }

  function gotoProgram(p: Program) {
    setFocused(false);
    setActiveIndex(-1);
    router.push(`/programs/${p.slug}`);
  }

  function doSearch() {
    if (!query.trim()) return;
    setFocused(false);
    router.push(`/programs?q=${encodeURIComponent(query.trim())}`);
  }

  function applyFilter(f: { route: string }) {
    router.push(f.route);
  }

  return (
    <div ref={wrapRef} className="w-full">
      {/* ── Input row ───────────────────────────────────────────────── */}
      <div
        className={cn(
          "flex items-stretch gap-0 rounded-2xl overflow-hidden transition-all duration-200",
          "bg-white/12 backdrop-blur-md border",
          focused
            ? "border-gold/60 shadow-[0_0_0_3px_rgba(200,150,26,0.18)]"
            : "border-white/25 hover:border-white/40",
        )}
      >
        <div className="flex items-center gap-3 flex-1 px-5 py-4">
          <Search
            size={20}
            className={cn("flex-shrink-0 transition-colors", focused ? "text-gold" : "text-white/50")}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIndex(-1); }}
            onFocus={() => setFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search by university, program, degree or country…"
            aria-label="Search by university, program, degree or country"
            aria-autocomplete="list"
            aria-expanded={showDrop}
            className={cn(
              "flex-1 bg-transparent text-white placeholder:text-white/45 outline-none",
              "text-[15px] sm:text-base font-medium min-w-0",
            )}
            autoComplete="off"
          />
          {query && (
            <button
              onClick={() => { setQuery(""); setActiveIndex(-1); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="text-white/40 hover:text-white/80 transition-colors flex-shrink-0"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <button
          onClick={doSearch}
          aria-label="Search"
          className={cn(
            "px-5 sm:px-7 flex items-center gap-2 font-bold text-sm flex-shrink-0",
            "bg-gold hover:bg-gold-light text-white transition-colors border-l border-gold/40",
          )}
        >
          <span className="hidden sm:inline">Search</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* ── Live results dropdown ────────────────────────────────────── */}
      <AnimatePresence>
        {showDrop && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute left-0 right-0 mt-2 z-50 rounded-2xl overflow-hidden shadow-2xl border border-white/15 backdrop-blur-xl bg-navy-dark/90"
          >
            {results.length > 0 ? (
              <>
                <div className="px-4 pt-3 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-white/30">
                  {results.length} match{results.length !== 1 ? "es" : ""}
                </div>
                {results.map((p, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={p.id}
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onMouseDown={(e) => { e.preventDefault(); gotoProgram(p); }}
                      className={cn(
                        "w-full text-left px-4 py-3 transition-colors border-t border-white/5 first:border-t-0",
                        isActive ? "bg-white/10" : "hover:bg-white/5",
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {/* Program */}
                          <p className="text-sm font-semibold text-white truncate">{p.name}</p>
                          {/* University + Country */}
                          <p className="text-xs text-white/50 truncate mt-0.5">
                            {p.universityName} · {p.country}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {/* Degree */}
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded-full",
                            DEGREE_COLOUR[p.degree] ?? "bg-white/10 text-white/70",
                          )}>
                            {p.degree}
                          </span>
                          {/* Tuition Fee */}
                          <span className="text-xs font-bold text-gold whitespace-nowrap">
                            {p.tuitionDisplay}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </>
            ) : (
              <div className="px-4 py-4 text-sm text-white/50">
                No programs match &ldquo;{query}&rdquo; yet.
              </div>
            )}

            <div className="px-4 py-3 border-t border-white/10">
              <button
                onMouseDown={(e) => { e.preventDefault(); doSearch(); }}
                className="text-xs text-gold hover:text-gold-light font-semibold flex items-center gap-1"
              >
                <Search size={11} />
                See all results for &ldquo;{query}&rdquo;
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Quick filter chips ───────────────────────────────────────── */}
      <div className="flex items-center flex-wrap gap-2 mt-3">
        <span className="text-[11px] text-white/35 font-medium uppercase tracking-wider">Quick:</span>
        {QUICK_FILTERS.map((f) => (
          <button
            key={f.label}
            onClick={() => applyFilter(f)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all",
              "bg-white/10 hover:bg-white/20 text-white/75 hover:text-white border border-white/15",
            )}
          >
            <span>{f.emoji}</span> {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
