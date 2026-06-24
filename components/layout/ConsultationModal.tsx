"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import InquiryForm from "@/components/forms/InquiryForm";

export type ConsultationModalProps = { isOpen: boolean; onClose: () => void };

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {

  /* Body scroll lock */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* Escape to close */
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cm-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[120] bg-black/55 backdrop-blur-sm"
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            key="cm-panel"
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-[121] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="w-full max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col pointer-events-auto"
              style={{ maxHeight: "min(90vh, 760px)" }}
              role="dialog"
              aria-modal="true"
              aria-label="Free Consultation Form"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border flex-shrink-0">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-1">
                    No Cost · No Obligation
                  </p>
                  <h2 className="text-xl font-bold text-navy font-display leading-tight">
                    Book a Free Consultation
                  </h2>
                  <p className="text-sm text-navy/50 mt-0.5">
                    A counsellor will contact you within 24 hours.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-navy/40 hover:text-navy hover:border-navy/20 transition-all flex-shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Scrollable body — InquiryForm handles all state */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <InquiryForm
                  variant="consultation"
                  onSuccess={onClose}
                  autoFocusFirst
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
