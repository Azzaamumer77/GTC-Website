"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bookmark, Calendar, Clock, DollarSign, MapPin, X } from "lucide-react";
import type { Program } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  programs:  Program[];
  isOpen:    boolean;
  onClose:   () => void;
  onRemove:  (id: string) => void;
  onClear:   () => void;
};

export default function ProgramSavedDrawer({ programs, isOpen, onClose, onRemove, onClear }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="saved-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Drawer — slides in from right */}
          <motion.div
            key="saved-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-[61] w-full max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div className="flex items-center gap-2.5">
                <Bookmark size={18} className="text-gold fill-gold" />
                <div>
                  <h2 className="font-bold text-navy font-display text-base leading-tight">
                    Saved Programs
                  </h2>
                  <p className="text-xs text-navy/40">{programs.length} program{programs.length !== 1 ? "s" : ""} saved</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {programs.length > 0 && (
                  <button
                    onClick={onClear}
                    className="text-xs text-navy/50 hover:text-red-500 font-medium flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <X size={11} /> Clear all
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close saved programs"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-navy/50 hover:text-navy hover:border-navy/20 transition-all"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto">
              {programs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                  <div className="w-16 h-16 rounded-full bg-gold/8 flex items-center justify-center mb-4">
                    <Bookmark size={24} className="text-gold/60" />
                  </div>
                  <h3 className="font-bold text-navy mb-2">No saved programs yet</h3>
                  <p className="text-sm text-navy/50 leading-relaxed">
                    Click the bookmark icon on any program card to save it for later.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {programs.map((p) => (
                    <div key={p.id} className="p-5 hover:bg-surface/60 transition-colors group">
                      <div className="flex items-start gap-3">
                        {/* University logo */}
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0",
                          p.universityColor,
                        )}>
                          {p.universityInitials}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] text-navy/40 mb-0.5 truncate">{p.universityName}</p>
                          <Link
                            href={`/programs/${p.slug}`}
                            onClick={onClose}
                            className="font-bold text-navy text-sm leading-snug hover:text-gtc-blue transition-colors line-clamp-2"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-gtc-blue font-medium mt-0.5">{p.degree}</p>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => onRemove(p.id)}
                          aria-label="Remove from saved"
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-navy/25 hover:text-red-400 hover:bg-red-50 transition-all flex-shrink-0 opacity-0 group-hover:opacity-100"
                        >
                          <X size={13} />
                        </button>
                      </div>

                      {/* Meta row */}
                      <div className="mt-3 ml-13 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-navy/50" style={{ marginLeft: "52px" }}>
                        <span className="flex items-center gap-1"><MapPin size={10} /> {p.country}</span>
                        <span className="flex items-center gap-1"><Clock size={10} /> {p.duration}</span>
                        <span className="flex items-center gap-1 font-semibold text-navy/70"><DollarSign size={10} /> {p.tuitionDisplay}</span>
                        <span className="flex items-center gap-1"><Calendar size={10} /> {p.intake[0]}{p.intake.length > 1 ? ` +${p.intake.length - 1}` : ""}</span>
                      </div>

                      {/* CTA */}
                      <div className="mt-3 ml-[52px] flex items-center gap-2">
                        <Link
                          href={`/programs/${p.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-navy hover:bg-navy-dark text-white text-xs font-bold transition-colors"
                        >
                          View Program <ArrowRight size={11} />
                        </Link>
                        <Link
                          href={`/apply?program=${encodeURIComponent(p.slug)}`}
                          onClick={onClose}
                          className="flex items-center gap-1 px-4 py-1.5 rounded-lg border border-border text-xs font-medium text-navy/60 hover:text-navy hover:border-navy/20 transition-colors"
                        >
                          Apply Now
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {programs.length > 0 && (
              <div className="border-t border-border p-5 bg-surface/40">
                <Link
                  href="/apply"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-all shadow-md"
                >
                  Apply to All Saved Programs
                  <ArrowRight size={15} />
                </Link>
                <p className="text-center text-[11px] text-navy/35 mt-2.5">
                  Saved programs are stored in your browser.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
