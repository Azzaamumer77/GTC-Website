"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, GraduationCap, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fetchPrograms } from "@/lib/api";
import { DEGREES } from "@/lib/programs-data";
import type { Program } from "@/lib/types";

const POPULAR = [
  "Computer Engineering",
  "Medicine",
  "Dentistry",
  "Business Administration",
  "Architecture",
  "Law",
  "Psychology",
  "Nursing",
];

const MAX_RESULTS = 6;

/** Every word typed must appear in the program name, university, city or tags. */
function matchPrograms(programs: Program[], query: string, degree: string): Program[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  const pool = degree ? programs.filter((p) => p.degree === degree) : programs;
  if (!tokens.length) return pool;

  const scored: { p: Program; score: number }[] = [];
  for (const p of pool) {
    const name = p.name.toLowerCase();
    const hay  = `${name} ${p.universityName} ${p.city} ${p.tags.join(" ")}`.toLowerCase();
    if (!tokens.every((t) => hay.includes(t))) continue;
    // programs whose *name* starts with / contains the query rank first
    const score = name.startsWith(tokens[0]) ? 0 : tokens.every((t) => name.includes(t)) ? 1 : 2;
    scored.push({ p, score });
  }
  return scored.sort((a, b) => a.score - b.score).map((s) => s.p);
}

export default function HeroSearch() {
  const router   = useRouter();
  const listId   = useId();
  const [degree,   setDegree]   = useState("");
  const [query,    setQuery]    = useState("");
  const [focused,  setFocused]  = useState(false);
  const [active,   setActive]   = useState(-1);
  const [programs, setPrograms] = useState<Program[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    fetchPrograms().then((p) => { if (alive) setPrograms(p); });
    return () => { alive = false; };
  }, []);

  const matches = useMemo(() => matchPrograms(programs, query, degree), [programs, query, degree]);
  const results = useMemo(() => (query.trim() ? matches.slice(0, MAX_RESULTS) : []), [matches, query]);
  const open    = focused && (query.trim().length > 0 || programs.length > 0);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setFocused(false);
        setActive(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  function go(q: string, d = degree) {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (d)        params.set("degree", d);
    setFocused(false);
    router.push(`/programs${params.size ? `?${params}` : ""}`);
  }

  function pick(p: Program) {
    setFocused(false);
    setActive(-1);
    router.push(`/programs/${p.slug}`);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocused(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && results[active]) pick(results[active]);
      else go(query);
    } else if (e.key === "Escape") {
      setFocused(false);
      setActive(-1);
    }
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      {/* ── Search bar: Degree type | free text | Search ─────────────── */}
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-[200px_1fr_auto] gap-3 p-3 rounded-2xl",
          "bg-white/95 shadow-2xl border transition-shadow",
          focused ? "border-gold shadow-[0_0_0_4px_rgba(245,166,35,0.25)]" : "border-white/60",
        )}
        role="search"
      >
        {/* Degree type */}
        <div className="relative">
          <select
            value={degree}
            onChange={(e) => { setDegree(e.target.value); setActive(-1); }}
            aria-label="Degree type"
            className="w-full h-12 pl-4 pr-9 rounded-xl bg-white border border-border text-[15px] font-medium text-navy outline-none focus:border-navy/40 appearance-none cursor-pointer"
          >
            <option value="">All degrees</option>
            {DEGREES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-navy/45" />
        </div>

        {/* Free-text search */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/40" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(-1); setFocused(true); }}
            onFocus={() => setFocused(true)}
            onKeyDown={onKeyDown}
            placeholder="Type a degree or subject, e.g. Computer Engineering"
            aria-label="Search programs"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            autoComplete="off"
            className="w-full h-12 pl-11 pr-10 rounded-xl bg-white border border-border text-[15px] font-medium text-navy placeholder:text-navy/40 outline-none focus:border-navy/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setActive(-1); inputRef.current?.focus(); }}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-navy/40 hover:text-navy/70"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => go(query)}
          className="h-12 px-8 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-[15px] flex items-center justify-center gap-2 transition-colors"
        >
          <Search size={18} /> Search
        </button>
      </div>

      {/* ── Suggestions ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl overflow-hidden bg-white shadow-2xl border border-border text-left"
          >
            {query.trim() ? (
              results.length > 0 ? (
                <>
                  <p className="px-4 pt-3 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-navy/40">
                    {matches.length} program{matches.length !== 1 ? "s" : ""} found
                  </p>
                  {results.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onMouseDown={(e) => { e.preventDefault(); pick(p); }}
                      className={cn(
                        "w-full text-left px-4 py-3 border-t border-border/60 first:border-t-0 transition-colors",
                        i === active ? "bg-surface" : "hover:bg-surface",
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-navy truncate">{p.name}</p>
                          <p className="text-xs text-navy/55 truncate mt-0.5">
                            {p.universityName} · {p.city} · {p.language}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gtc-blue/10 text-gtc-blue">
                            {p.degree}
                          </span>
                          <span className="text-xs font-bold text-orange whitespace-nowrap">{p.tuitionDisplay}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onMouseDown={(e) => { e.preventDefault(); go(query); }}
                    className="w-full px-4 py-3 border-t border-border text-left text-sm font-semibold text-gtc-blue hover:bg-surface flex items-center gap-2"
                  >
                    <Search size={14} />
                    See all {matches.length} result{matches.length !== 1 ? "s" : ""} for &ldquo;{query.trim()}&rdquo;
                  </button>
                </>
              ) : (
                <div className="px-4 py-5 text-sm text-navy/60">
                  No programs match &ldquo;{query}&rdquo;{degree ? ` at ${degree} level` : ""}. Try a broader word
                  like &ldquo;engineering&rdquo;, or{" "}
                  <a href="/contact" className="font-semibold text-gtc-blue underline">ask a counsellor</a>.
                </div>
              )
            ) : (
              <div className="p-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-navy/40 mb-2.5">
                  Popular searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onMouseDown={(e) => { e.preventDefault(); setQuery(s); inputRef.current?.focus(); }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-surface hover:bg-gtc-blue/10 text-navy border border-border transition-colors"
                    >
                      <GraduationCap size={12} className="text-gtc-blue" /> {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
