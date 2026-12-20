"use client";

import Link from "next/link";
import { ArrowRight, BookmarkCheck, BookmarkPlus, Calendar, Clock, DollarSign, GraduationCap, MapPin, PlusCircle, Star, X } from "lucide-react";
import type { Program } from "@/lib/types";
import { cn } from "@/lib/utils";
import UniversityLogo from "@/components/universities/UniversityLogo";

type Props = {
  program:     Program;
  view:        "grid" | "list";
  isSaved:     boolean;
  isCompared:  boolean;
  compareCount: number;
  onSave:      (p: Program) => void;
  onCompare:   (p: Program) => void;
};

const DEGREE_COLOURS: Record<string, string> = {
  Bachelor:  "bg-gtc-blue/10  text-gtc-blue",
  Master:    "bg-teal/10      text-teal",
  PhD:       "bg-purple-100   text-purple-700",
  Diploma:   "bg-gold/10      text-gold",
  Associate: "bg-orange-100   text-orange-700",
};

export default function ProgramCard({
  program: p,
  view,
  isSaved,
  isCompared,
  compareCount,
  onSave,
  onCompare,
}: Props) {
  const canAddCompare = !isCompared && compareCount < 3;

  if (view === "list") {
    return (
      <article className="bg-white border border-border rounded-2xl p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md hover:border-navy/20 transition-all group">
        {/* Logo */}
        <UniversityLogo id={p.universityId} initials={p.universityInitials} color={p.universityColor} size="md" logoUrl={p.universityLogo} website={p.universityWebsite} />

        {/* Body */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
            <div>
              <p className="text-xs text-navy/45 mb-0.5">{p.universityName}</p>
              <h3 className="font-bold text-navy text-base leading-snug">
                <Link href={`/programs/${p.slug}`} className="hover:text-gtc-blue transition-colors">
                  {p.name}
                </Link>
              </h3>
            </div>
            <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0", DEGREE_COLOURS[p.degree] ?? "bg-gray-100 text-gray-700")}>
              {p.degree}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-navy/55 mt-2">
            <span className="flex items-center gap-1"><MapPin size={11} /> {p.city}, {p.country}</span>
            <span className="flex items-center gap-1"><Clock size={11} /> {p.duration}</span>
            <span className="flex items-center gap-1"><GraduationCap size={11} /> {p.language}</span>
            <span className="flex items-center gap-1"><Calendar size={11} /> {p.intake.join(" · ")}</span>
            <span className="flex items-center gap-1 font-semibold text-navy/80"><DollarSign size={11} /> {p.tuitionDisplay}</span>
            {p.scholarship && (
              <span className="flex items-center gap-1 text-teal font-semibold">
                <Star size={11} fill="currentColor" /> Scholarship
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex sm:flex-col items-center gap-2 flex-shrink-0">
          <Link
            href={`/programs/${p.slug}`}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            Apply <ArrowRight size={12} />
          </Link>
          <div className="flex gap-1.5">
            <button
              onClick={() => onSave(p)}
              aria-label={isSaved ? "Unsave program" : "Save program"}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center border transition-all",
                isSaved
                  ? "bg-gold/10 border-gold/30 text-gold"
                  : "border-border text-navy/40 hover:border-navy/20 hover:text-navy",
              )}
            >
              {isSaved ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
            </button>
            <button
              onClick={() => onCompare(p)}
              disabled={!canAddCompare && !isCompared}
              aria-label={isCompared ? "Remove from compare" : "Add to compare"}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center border transition-all",
                isCompared
                  ? "bg-gtc-blue/10 border-gtc-blue/30 text-gtc-blue"
                  : canAddCompare
                    ? "border-border text-navy/40 hover:border-navy/20 hover:text-navy"
                    : "border-border text-navy/20 cursor-not-allowed",
              )}
            >
              {isCompared ? <X size={14} /> : <PlusCircle size={14} />}
            </button>
          </div>
        </div>
      </article>
    );
  }

  /* ── Grid card ─────────────────────────────────────────────── */
  return (
    <article className="bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:border-navy/20 hover:-translate-y-0.5 transition-all duration-200 flex flex-col group">
      {/* Header: logo + badge + save */}
      <div className="p-5 pb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <UniversityLogo id={p.universityId} initials={p.universityInitials} color={p.universityColor} size="sm" logoUrl={p.universityLogo} website={p.universityWebsite} />
          <div className="min-w-0">
            <p className="text-[11px] text-navy/40 truncate">{p.universityName}</p>
            {p.featured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-gold uppercase tracking-wider">
                <Star size={9} fill="currentColor" /> Featured
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onSave(p)}
          aria-label={isSaved ? "Unsave program" : "Save program"}
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center border transition-all flex-shrink-0",
            isSaved
              ? "bg-gold/10 border-gold/30 text-gold"
              : "border-border text-navy/30 hover:border-navy/20 hover:text-navy/60",
          )}
        >
          {isSaved ? <BookmarkCheck size={14} /> : <BookmarkPlus size={14} />}
        </button>
      </div>

      {/* Program name + degree */}
      <div className="px-5 pb-4 flex-1">
        <h3 className="font-bold text-navy text-[15px] leading-snug mb-2">
          <Link href={`/programs/${p.slug}`} className="hover:text-gtc-blue transition-colors line-clamp-2">
            {p.name}
          </Link>
        </h3>
        <span className={cn("inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full", DEGREE_COLOURS[p.degree] ?? "bg-gray-100 text-gray-700")}>
          {p.degree}
        </span>
      </div>

      {/* Meta grid */}
      <div className="px-5 pb-4 grid grid-cols-2 gap-x-4 gap-y-2">
        <div className="flex items-center gap-1.5 text-xs text-navy/55">
          <MapPin size={11} className="flex-shrink-0" />
          <span className="truncate">{p.country}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-navy/55">
          <Clock size={11} className="flex-shrink-0" />
          {p.duration}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-navy/80">
          <DollarSign size={11} className="flex-shrink-0" />
          {p.tuitionDisplay}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-navy/55">
          <Calendar size={11} className="flex-shrink-0" />
          <span className="truncate">{p.intake[0]}{p.intake.length > 1 ? ` +${p.intake.length - 1}` : ""}</span>
        </div>
      </div>

      {/* Scholarship badge */}
      {p.scholarship && (
        <div className="px-5 pb-3">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal bg-teal/8 border border-teal/15 px-2.5 py-1 rounded-full">
            <Star size={10} fill="currentColor" /> Scholarship Available
          </span>
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-border mx-5" />

      {/* Footer actions */}
      <div className="p-4 flex items-center justify-between gap-2">
        <button
          onClick={() => onCompare(p)}
          disabled={!canAddCompare && !isCompared}
          title={!canAddCompare && !isCompared ? "You can compare up to 3 programs — remove one first" : undefined}
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium transition-all px-3 py-1.5 rounded-lg border",
            isCompared
              ? "bg-gtc-blue/10 border-gtc-blue/20 text-gtc-blue"
              : canAddCompare
                ? "border-border text-navy/50 hover:border-navy/20 hover:text-navy"
                : "border-border text-navy/20 cursor-not-allowed",
          )}
        >
          {isCompared ? <><X size={12} /> Remove</> : <><PlusCircle size={12} /> Compare</>}
        </button>

        <Link
          href={`/programs/${p.slug}`}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-bold transition-colors"
        >
          Apply Now <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
