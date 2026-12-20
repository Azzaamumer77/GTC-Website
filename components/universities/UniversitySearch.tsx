"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  MapPin,
  Search,
  Star,
  X,
} from "lucide-react";
import type { Program } from "@/lib/types";
import { PROGRAMS as STATIC_PROGRAMS } from "@/lib/programs-data";
import { cn } from "@/lib/utils";
import UniversityLogo from "./UniversityLogo";

/* ── University profile built from programs ─────────────────────── */
type UniversityProfile = {
  id:             string;
  name:           string;
  initials:       string;
  color:          string;
  country:        string;
  city:           string;
  logoUrl?:       string | null;
  website?:       string | null;
  programs:       Program[];
  degrees:        string[];
  hasScholarship: boolean;
  featured:       boolean;
  ranking?:       string;
};

function buildProfiles(programs: Program[]): UniversityProfile[] {
  const map = new Map<string, UniversityProfile>();

  for (const p of programs) {
    const existing = map.get(p.universityId);
    if (existing) {
      existing.programs.push(p);
      if (!existing.degrees.includes(p.degree)) existing.degrees.push(p.degree);
      if (p.scholarship) existing.hasScholarship = true;
      if (p.featured)    existing.featured       = true;
      if (p.ranking && !existing.ranking) existing.ranking = p.ranking;
    } else {
      map.set(p.universityId, {
        id:             p.universityId,
        name:           p.universityName,
        initials:       p.universityInitials,
        color:          p.universityColor,
        country:        p.country,
        city:           p.city,
        logoUrl:        p.universityLogo,
        website:        p.universityWebsite,
        programs:       [p],
        degrees:        [p.degree],
        hasScholarship: p.scholarship,
        featured:       p.featured,
        ranking:        p.ranking,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    if (b.featured !== a.featured) return b.featured ? 1 : -1;
    return b.programs.length - a.programs.length;
  });
}

const COUNTRIES_ORDER = ["Turkey", "United Kingdom", "Malaysia", "Canada", "Europe"];

const COUNTRY_FLAG: Record<string, string> = {
  Turkey:           "🇹🇷",
  "United Kingdom": "🇬🇧",
  Malaysia:         "🇲🇾",
  Canada:           "🇨🇦",
  Europe:           "🇪🇺",
};

const DEGREE_COLOUR: Record<string, string> = {
  Bachelor: "bg-gtc-blue/10 text-gtc-blue",
  Master:   "bg-teal/10     text-teal",
  PhD:      "bg-purple-100  text-purple-700",
  Diploma:  "bg-gold/10     text-gold",
};

/* ── Filter logic ───────────────────────────────────────────────── */
function applyFilters(
  profiles:        UniversityProfile[],
  q:               string,
  countries:       string[],
  degrees:         string[],
  scholarshipOnly: boolean,
): UniversityProfile[] {
  const term = q.toLowerCase().trim();

  return profiles.filter((u) => {
    if (term) {
      const hit =
        u.name.toLowerCase().includes(term)    ||
        u.city.toLowerCase().includes(term)    ||
        u.country.toLowerCase().includes(term) ||
        u.degrees.some((d) => d.toLowerCase().includes(term)) ||
        u.programs.some((p) => p.name.toLowerCase().includes(term));
      if (!hit) return false;
    }
    if (countries.length > 0 && !countries.includes(u.country)) return false;
    if (degrees.length > 0 && !u.degrees.some((d) => degrees.includes(d))) return false;
    if (scholarshipOnly && !u.hasScholarship) return false;
    return true;
  });
}

/* ── University card ────────────────────────────────────────────── */
function UniversityCard({ u, showFlag }: { u: UniversityProfile; showFlag?: boolean }) {
  const programsHref = `/programs?university=${encodeURIComponent(u.name)}`;
  return (
    <div className="relative bg-white border border-border rounded-2xl p-6 hover:shadow-md hover:border-navy/20 transition-all flex flex-col">
      <div className="flex items-start gap-4 mb-4">
        <UniversityLogo id={u.id} initials={u.initials} color={u.color} logoUrl={u.logoUrl} website={u.website} />
        <div className="min-w-0">
          <h3 className="font-bold text-navy text-sm leading-snug mb-1">
            {/* Stretched link: makes the whole card (logo, name, empty space) clickable */}
            <Link
              href={programsHref}
              className="hover:text-gtc-blue transition-colors after:absolute after:inset-0 after:rounded-2xl"
            >
              {u.name}
            </Link>
          </h3>
          <p className="text-xs text-navy/45 flex items-center gap-1 flex-wrap">
            <MapPin size={11} className="flex-shrink-0" />
            {u.city}
            {showFlag && (
              <span className="ml-0.5">{COUNTRY_FLAG[u.country] ?? ""}</span>
            )}
          </p>
          {u.ranking && (
            <p className="text-[11px] text-gold font-semibold mt-0.5">{u.ranking}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {u.degrees.map((d) => (
          <span
            key={d}
            className={cn(
              "text-[11px] font-semibold px-2.5 py-0.5 rounded-full",
              DEGREE_COLOUR[d] ?? "bg-gray-100 text-gray-600",
            )}
          >
            {d}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 text-xs text-navy/50 mb-4">
        <span className="flex items-center gap-1">
          <BookOpen size={12} />
          {u.programs.length} program{u.programs.length !== 1 ? "s" : ""}
        </span>
        {u.hasScholarship && (
          <span className="flex items-center gap-1 text-teal font-semibold">
            <Star size={11} fill="currentColor" /> Scholarships
          </span>
        )}
      </div>

      <div className="flex-1 space-y-1.5 mb-5">
        {u.programs.slice(0, 3).map((p) => (
          <Link
            key={p.id}
            href={`/programs/${p.slug}`}
            className="relative z-10 flex items-center gap-1.5 text-xs text-navy/60 hover:text-gtc-blue transition-colors leading-snug"
          >
            <GraduationCap size={11} className="flex-shrink-0 text-navy/30" />
            {p.name}
          </Link>
        ))}
        {u.programs.length > 3 && (
          <p className="text-[11px] text-navy/35">+{u.programs.length - 3} more programs</p>
        )}
      </div>

      <Link
        href={programsHref}
        className="relative z-10 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-border text-sm font-semibold text-navy hover:bg-surface hover:border-navy/20 transition-all mt-auto"
      >
        View All Programs <ArrowRight size={13} />
      </Link>
    </div>
  );
}

/* ── Main component ──────────────────────────────────────────────── */
export default function UniversitySearch({ programs: initialPrograms }: { programs?: Program[] }) {
  const [q,               setQ]               = useState("");
  const [countries,       setCountries]       = useState<string[]>([]);
  const [degrees,         setDegrees]         = useState<string[]>([]);
  const [scholarshipOnly, setScholarshipOnly] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allProfiles = useMemo(
    () => buildProfiles(initialPrograms ?? STATIC_PROGRAMS),
    [initialPrograms],
  );

  const allCountries = useMemo(
    () => COUNTRIES_ORDER.filter((c) => allProfiles.some((u) => u.country === c)),
    [allProfiles],
  );

  const allDegrees = useMemo(
    () => ["Bachelor", "Master", "PhD", "Diploma"].filter((d) =>
      allProfiles.some((u) => u.degrees.includes(d)),
    ),
    [allProfiles],
  );

  const isFiltered   = q.trim() !== "" || countries.length > 0 || degrees.length > 0 || scholarshipOnly;
  const filterCount  = countries.length + degrees.length + (scholarshipOnly ? 1 : 0);

  const filtered = useMemo(
    () => applyFilters(allProfiles, q, countries, degrees, scholarshipOnly),
    [allProfiles, q, countries, degrees, scholarshipOnly],
  );

  const reset = () => {
    setQ("");
    setCountries([]);
    setDegrees([]);
    setScholarshipOnly(false);
  };

  const toggleCountry = (c: string) =>
    setCountries((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);

  const toggleDegree = (d: string) =>
    setDegrees((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]);

  return (
    <div className="min-h-screen">

      {/* ── Hero + Search Bar ──────────────────────────────────────── */}
      <div className="bg-navy-gradient py-14 lg:py-20">
        <div className="container-gtc">
          <p className="text-xs font-bold uppercase tracking-widest text-gold/80 mb-3">Our University Network</p>
          <h1
            className="font-display font-bold text-white mb-3 leading-tight"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)" }}
          >
            {allProfiles.length}+ Partner Universities
          </h1>
          <p className="text-white/50 text-[15px] max-w-xl mb-8 leading-relaxed">
            We work with top-ranked institutions across 5 destinations.
            Search by name, city, program, or degree — find your perfect fit.
          </p>

          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { label: "Partner Universities", value: allProfiles.length },
              { label: "Programs Available",   value: `${(initialPrograms ?? STATIC_PROGRAMS).length}+` },
              { label: "Countries",            value: 5 },
              { label: "Students Placed",      value: "5,000+" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="max-w-2xl">
            <div className="flex items-stretch bg-white rounded-2xl shadow-2xl shadow-black/25 overflow-hidden">
              <div className="flex items-center gap-3 flex-1 px-5 py-4">
                <Search size={18} className="text-navy/35 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search by name, city, program, degree…"
                  className="flex-1 bg-transparent text-navy placeholder:text-navy/35 outline-none text-[15px]"
                  autoComplete="off"
                />
                {q && (
                  <button
                    onClick={() => setQ("")}
                    className="text-navy/30 hover:text-navy/60 transition-colors"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
              <button
                onClick={() => inputRef.current?.focus()}
                className="px-7 bg-gold hover:bg-gold-light text-white font-bold text-sm transition-colors whitespace-nowrap flex items-center border-l border-gold/30"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Filter Strip ──────────────────────────────────────────── */}
      <div className="bg-white border-b border-border">
        <div className="container-gtc py-3.5">
          <div className="flex flex-wrap items-center gap-2">

            <span className="text-[10px] font-bold uppercase tracking-widest text-navy/30 flex-shrink-0 hidden sm:block">
              Filter
            </span>

            {allCountries.map((c) => {
              const active = countries.includes(c);
              const name   = c === "United Kingdom" ? "UK" : c;
              return (
                <button
                  key={c}
                  onClick={() => toggleCountry(c)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                    active
                      ? "bg-navy border-navy text-white"
                      : "bg-white border-border text-navy/60 hover:border-navy/25 hover:text-navy",
                  )}
                >
                  <span>{COUNTRY_FLAG[c] ?? ""}</span>
                  {name}
                </button>
              );
            })}

            <span className="w-px h-5 bg-border" />

            {allDegrees.map((d) => {
              const active = degrees.includes(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleDegree(d)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                    active
                      ? "bg-navy border-navy text-white"
                      : "bg-white border-border text-navy/60 hover:border-navy/25 hover:text-navy",
                  )}
                >
                  {d}
                </button>
              );
            })}

            <span className="w-px h-5 bg-border" />

            <button
              onClick={() => setScholarshipOnly((v) => !v)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                scholarshipOnly
                  ? "bg-teal/10 border-teal/50 text-teal"
                  : "bg-white border-border text-navy/60 hover:border-navy/25 hover:text-navy",
              )}
            >
              <Star size={11} fill={scholarshipOnly ? "currentColor" : "none"} />
              Scholarships
            </button>

            {isFiltered && (
              <button
                onClick={reset}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border border-border text-navy/40 hover:text-navy/70 hover:border-navy/25 transition-colors sm:ml-auto"
              >
                <X size={11} />
                Clear{filterCount > 0 ? ` (${filterCount})` : ""}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Content ───────────────────────────────────────────────── */}
      <div className="container-gtc py-10">
        {isFiltered ? (
          <>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <p className="text-sm text-navy/60">
                <span className="font-bold text-navy">{filtered.length}</span>
                {" "}{filtered.length === 1 ? "university" : "universities"} found
                {q.trim() && (
                  <> for <span className="font-medium text-navy">&ldquo;{q.trim()}&rdquo;</span></>
                )}
              </p>
              <button
                onClick={reset}
                className="text-xs text-gtc-blue hover:text-navy font-medium flex items-center gap-1 transition-colors"
              >
                <X size={12} /> Clear filters
              </button>
            </div>

            {filtered.length === 0 ? (
              <div className="py-24 text-center">
                <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mx-auto mb-5">
                  <Search size={24} className="text-navy/30" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">No universities found</h3>
                <p className="text-sm text-navy/50 max-w-xs mx-auto mb-6">
                  Try a different search term or adjust your filters.
                </p>
                <button
                  onClick={reset}
                  className="px-6 py-2.5 rounded-xl bg-navy text-white font-semibold text-sm hover:bg-navy-dark transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((u) => (
                  <UniversityCard key={u.id} u={u} showFlag />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-14">
            {COUNTRIES_ORDER.map((country) => {
              const profiles = allProfiles.filter((u) => u.country === country);
              if (!profiles.length) return null;
              return (
                <section key={country}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl leading-none">{COUNTRY_FLAG[country] ?? "🌍"}</span>
                      <div>
                        <h2 className="text-xl font-bold text-navy font-display leading-tight">{country}</h2>
                        <p className="text-sm text-navy/45">
                          {profiles.length} {profiles.length === 1 ? "university" : "universities"}{" · "}
                          {profiles.reduce((n, u) => n + u.programs.length, 0)} programs
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/programs?country=${encodeURIComponent(country)}`}
                      className="text-sm font-medium text-gtc-blue hover:text-navy flex items-center gap-1 transition-colors flex-shrink-0"
                    >
                      Browse all <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {profiles.map((u) => (
                      <UniversityCard key={u.id} u={u} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Bottom CTA ────────────────────────────────────────────── */}
      <div className="bg-surface border-t border-border py-16 mt-8">
        <div className="container-gtc text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-3">
            Not sure where to apply?
          </p>
          <h2 className="text-2xl font-bold text-navy font-display mb-3">
            Let a counsellor match you to the right university
          </h2>
          <p className="text-navy/55 text-sm max-w-md mx-auto mb-8">
            Our expert advisors have helped 5,000+ students find and apply to the perfect programme.
            Free, no-obligation consultation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/apply"
              className="px-8 py-3.5 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-all shadow-md hover:-translate-y-0.5"
            >
              Book Free Consultation
            </Link>
            <Link
              href="/programs"
              className="px-8 py-3.5 rounded-xl border border-border text-navy font-semibold text-sm hover:bg-white hover:border-navy/20 transition-colors"
            >
              Browse All Programs
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
