"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, GraduationCap, Landmark, MapPin, Search, X } from "lucide-react";
import { PROGRAMS } from "@/lib/programs-data";
import { cn } from "@/lib/utils";

/* ── Search hit types ───────────────────────────────────────────── */
type HitType = "program" | "university" | "destination";
type Hit = {
  type:  HitType;
  label: string;
  sub:   string;
  slug?: string;  /* navigate directly to program page */
  q:     string;  /* fallback query for /programs?q= */
};

const ICON: Record<HitType, React.ReactNode> = {
  program:     <GraduationCap size={15} className="text-gtc-blue" />,
  university:  <Landmark      size={15} className="text-teal"     />,
  destination: <MapPin        size={15} className="text-gold"     />,
};

const COUNTRIES = ["Turkey", "United Kingdom", "Malaysia", "Canada", "Europe"];

const QUICK = [
  { label: "🇹🇷 Turkey",     q: "Turkey"         },
  { label: "🇬🇧 UK",         q: "United Kingdom" },
  { label: "🇲🇾 Malaysia",   q: "Malaysia"       },
  { label: "🇨🇦 Canada",     q: "Canada"         },
  { label: "📚 Bachelor",    q: "Bachelor"       },
  { label: "🎓 Master",      q: "Master"         },
  { label: "⭐ Scholarship", q: "Scholarship"    },
];

/* ── Build hit list from query ──────────────────────────────────── */
function buildHits(query: string): Hit[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const hits: Hit[] = [];

  /* Programs (name + degree + tags) */
  PROGRAMS.filter((p) =>
    p.name.toLowerCase().includes(q) ||
    p.degree.toLowerCase().includes(q) ||
    p.tags.some((t) => t.toLowerCase().includes(q))
  )
    .slice(0, 5)
    .forEach((p) =>
      hits.push({
        type:  "program",
        label: p.name,
        sub:   `${p.degree} · ${p.universityName} · ${p.country}`,
        slug:  p.slug,
        q:     p.name,
      })
    );

  /* Universities (deduplicated) */
  const seen = new Set<string>();
  PROGRAMS.filter((p) => p.universityName.toLowerCase().includes(q))
    .forEach((p) => {
      if (!seen.has(p.universityId)) {
        seen.add(p.universityId);
        hits.push({
          type:  "university",
          label: p.universityName,
          sub:   `${p.country} — ${PROGRAMS.filter((x) => x.universityId === p.universityId).length} programs`,
          q:     p.universityName,
        });
      }
    });

  /* Destinations */
  COUNTRIES.filter((c) => c.toLowerCase().includes(q)).forEach((c) =>
    hits.push({ type: "destination", label: `Study in ${c}`, sub: "Destination", q: c })
  );

  return hits.slice(0, 9);
}

/* ── Props ──────────────────────────────────────────────────────── */
export type SearchModalProps = { isOpen: boolean; onClose: () => void };

/* ── Component ──────────────────────────────────────────────────── */
export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router             = useRouter();
  const [query, setQuery]  = useState("");
  const [active, setActive] = useState(-1);
  const inputRef           = useRef<HTMLInputElement>(null);

  const hits = useMemo(() => buildHits(query), [query]);

  /* Body lock + focus */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Intentional: start every open with an empty query.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQuery("");
      setActive(-1);
      const t = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(t);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  /* Keyboard navigation */
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (!isOpen) return;
      if (e.key === "Escape")    { onClose(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setActive((a) => Math.max(a - 1, -1)); }
      if (e.key === "Enter") {
        if (active >= 0 && hits[active]) selectHit(hits[active]);
        else if (query.trim())           goSearch(query);
      }
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, active, hits, query]); // eslint-disable-line react-hooks/exhaustive-deps

  function goSearch(q: string) {
    router.push(`/programs?q=${encodeURIComponent(q.trim())}`);
    onClose();
  }

  function selectHit(hit: Hit) {
    if (hit.slug) router.push(`/programs/${hit.slug}`);
    else          goSearch(hit.q);
    onClose();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="sm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 z-[120] bg-navy-dark/75 backdrop-blur-sm"
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            key="sm-panel"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0,   scale: 1    }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-[8%] left-1/2 -translate-x-1/2 z-[121] w-full max-w-2xl px-4"
          >
            <div
              className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Program Search"
            >
              {/* Search input row */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
                <Search size={20} className="text-navy/35 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setActive(-1); }}
                  placeholder="Search programs, universities, destinations…"
                  autoComplete="off"
                  className="flex-1 text-navy text-base outline-none placeholder:text-navy/30 font-medium bg-transparent"
                />
                <div className="flex items-center gap-2 flex-shrink-0">
                  {query && (
                    <button
                      onClick={() => { setQuery(""); setActive(-1); inputRef.current?.focus(); }}
                      className="text-navy/35 hover:text-navy transition-colors"
                      aria-label="Clear"
                    >
                      <X size={16} />
                    </button>
                  )}
                  <span className="hidden sm:flex items-center gap-1 text-[11px] text-navy/25 font-mono">
                    <kbd className="px-1.5 py-0.5 rounded border border-navy/10 bg-surface">ESC</kbd>
                  </span>
                </div>
              </div>

              {/* Results or quick tags */}
              {hits.length > 0 ? (
                <ul className="max-h-80 overflow-y-auto">
                  {hits.map((hit, i) => (
                    <li key={`${hit.type}-${hit.label}`}>
                      <button
                        onMouseEnter={() => setActive(i)}
                        onMouseDown={(e) => { e.preventDefault(); selectHit(hit); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-5 py-3.5 text-left transition-colors",
                          i === active ? "bg-surface" : "hover:bg-surface/60",
                        )}
                      >
                        <span className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center flex-shrink-0 shadow-sm">
                          {ICON[hit.type]}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-navy truncate">{hit.label}</p>
                          <p className="text-xs text-navy/40 truncate">{hit.sub}</p>
                        </div>
                        <ArrowRight size={14} className="text-navy/20 flex-shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                /* Quick search chips (shown when no query) */
                <div className="px-5 py-5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-navy/30 mb-3">
                    Quick Search
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK.map((t) => (
                      <button
                        key={t.label}
                        onMouseDown={(e) => { e.preventDefault(); goSearch(t.q); }}
                        className="px-3.5 py-1.5 rounded-full border border-border bg-surface text-sm font-medium text-navy/60 hover:border-navy/25 hover:text-navy hover:bg-white transition-all"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer: search all */}
              {query.trim() && (
                <div className="border-t border-border px-5 py-3.5">
                  <button
                    onMouseDown={(e) => { e.preventDefault(); goSearch(query); }}
                    className="flex items-center gap-2 text-sm font-medium text-gtc-blue hover:text-navy transition-colors"
                  >
                    <Search size={13} />
                    Search all programs for &ldquo;{query}&rdquo;
                    <ArrowRight size={13} className="ml-0.5" />
                  </button>
                </div>
              )}

              {/* Keyboard hint */}
              <div className="border-t border-border/50 px-5 py-2.5 bg-surface/30 hidden sm:flex items-center gap-4">
                {[
                  { keys: ["↑", "↓"], label: "Navigate" },
                  { keys: ["↵"],      label: "Select"   },
                  { keys: ["ESC"],    label: "Close"    },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5 text-[11px] text-navy/30">
                    {item.keys.map((k) => (
                      <kbd key={k} className="px-1.5 py-0.5 rounded border border-navy/10 bg-white font-mono">
                        {k}
                      </kbd>
                    ))}
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
