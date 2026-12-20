"use client";

import Image from "next/image";
import { waLink } from "@/lib/site";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Lock, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Destination = {
  flag: string;
  country: string;
  tagline: string;
  href: string;
  universities: string[];
};

type NavLink = {
  label: string;
  href: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  destinations: Destination[];
  navLinks: NavLink[];
  currentPath: string;
  onConsultation: () => void;
};

export default function MobileNav({ open, onClose, destinations, navLinks, currentPath, onConsultation }: Props) {
  const [destOpen, setDestOpen] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm xl:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-[min(360px,100vw)] bg-white shadow-2xl flex flex-col xl:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <Link href="/" onClick={onClose} className="flex items-center gap-2.5">
                <Image src="/GTCLogo.jpg" alt="GTC" width={32} height={32} className="w-8 h-8 rounded-lg object-cover" />
                <span className="font-bold text-navy font-display text-[16px]">GlobeTrek</span>
              </Link>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-navy/60 hover:text-navy hover:bg-surface"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable nav */}
            <nav className="flex-1 overflow-y-auto py-3 px-4">

              {/* Destinations accordion */}
              <button
                onClick={() => setDestOpen((o) => !o)}
                className="flex w-full items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-navy hover:bg-surface"
              >
                Destinations
                <ChevronDown
                  size={16}
                  className={cn("transition-transform duration-200", destOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence initial={false}>
                {destOpen && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-3 mt-1 mb-2 space-y-1 border-l-2 border-gold pl-3">
                      {destinations.map((dest) => (
                        <Link
                          key={dest.country}
                          href={dest.href}
                          onClick={onClose}
                          className="flex items-center gap-2.5 py-2.5 px-2 rounded-lg text-sm text-navy/80 hover:text-navy hover:bg-surface"
                        >
                          <span className="text-xl">{dest.flag}</span>
                          <span className="font-medium">{dest.country}</span>
                        </Link>
                      ))}
                      <Link
                        href="/destinations"
                        onClick={onClose}
                        className="block py-2 px-2 text-xs font-semibold text-gtc-blue hover:underline"
                      >
                        All destinations &rarr;
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Other links */}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center px-3 py-3 rounded-xl text-sm font-semibold hover:bg-surface",
                    currentPath === link.href ? "text-gold bg-surface" : "text-navy",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Bottom CTAs */}
            <div className="border-t border-border p-4 space-y-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-navy/20 text-sm font-medium text-navy hover:bg-surface"
              >
                <Phone size={15} /> Call / WhatsApp Us
              </a>
              <button
                onClick={onConsultation}
                className="flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-semibold bg-gold text-white hover:bg-gold-light"
              >
                Free Consultation
              </button>
              <a
                href={process.env.NEXT_PUBLIC_CRM_URL || "/admin"}
                className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-xs font-medium text-navy/40 hover:text-navy/70 hover:bg-surface transition-colors"
              >
                <Lock size={12} /> Staff Portal
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
