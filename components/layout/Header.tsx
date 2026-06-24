"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Lock, Menu, Phone, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import MobileNav        from "./MobileNav";
import ConsultationModal from "./ConsultationModal";
import SearchModal       from "./SearchModal";

/* ── Data ────────────────────────────────────────────────────────── */
const DESTINATIONS = [
  {
    flag: "🇹🇷", country: "Turkey",
    tagline: "World-class education meets rich heritage",
    href: "/destinations/turkey",
    universities: ["Istanbul University", "Middle East Technical University", "Bogazici University"],
  },
  {
    flag: "🇬🇧", country: "United Kingdom",
    tagline: "Centuries of academic excellence",
    href: "/destinations/uk",
    universities: ["University of Manchester", "University of Leeds", "Sheffield Hallam University"],
  },
  {
    flag: "🇲🇾", country: "Malaysia",
    tagline: "Affordable quality in the heart of Asia",
    href: "/destinations/malaysia",
    universities: ["University of Malaya", "Universiti Putra Malaysia", "HELP University"],
  },
  {
    flag: "🇨🇦", country: "Canada",
    tagline: "Innovation and multicultural excellence",
    href: "/destinations/canada",
    universities: ["University of Toronto", "UBC", "McMaster University"],
  },
  {
    flag: "🇪🇺", country: "Europe",
    tagline: "Diverse pathways across top EU nations",
    href: "/destinations/europe",
    universities: ["University of Vienna", "Prague University", "Jagiellonian University"],
  },
];

const NAV_LINKS = [
  { label: "About Us",     href: "/about"         },
  { label: "Programs",     href: "/programs"       },
  { label: "Universities", href: "/universities"   },
  { label: "Services",     href: "/services"       },
  { label: "Students",     href: "/students"       },
  { label: "Blog",         href: "/blog"           },
  { label: "Contact",      href: "/contact"        },
];

/* ── Component ───────────────────────────────────────────────────── */
export default function Header() {
  const pathname = usePathname();

  const [scrolled,       setScrolled]       = useState(false);
  const [megaOpen,       setMegaOpen]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [searchOpen,     setSearchOpen]     = useState(false);
  const [consultOpen,    setConsultOpen]    = useState(false);

  /* ── Scroll detection ─────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Close mega menu on route change ─────────────────────────── */
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  /* ── Keyboard shortcut: Ctrl/Cmd+K → search ──────────────────── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  /* ── Visual state ─────────────────────────────────────────────── */
  /* Header is transparent ONLY on homepage when at top */
  const isHomepage    = pathname === "/";
  const isTransparent = isHomepage && !scrolled && !megaOpen;

  /* ── Active link helper ───────────────────────────────────────── */
  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  /* ── Destinations active (check any destination href) ────────── */
  const destActive = DESTINATIONS.some((d) => pathname.startsWith(d.href));

  return (
    <>
      {/* ── Full-screen backdrop for mega menu (closes on click) ──── */}
      {megaOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMegaOpen(false)}
          aria-hidden
        />
      )}

      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isTransparent
            ? "bg-transparent"
            : "bg-white/96 backdrop-blur-md shadow-[0_1px_0_0_#E5E9F2]",
        )}
      >
        {/* ── Announcement bar (visible when scrolled away from hero) ── */}
        <AnimatePresence>
          {scrolled && isHomepage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="bg-navy">
                <div className="container-gtc flex items-center justify-between py-1.5">
                  <p className="text-xs text-white/60 hidden sm:block">
                    Trusted by <strong className="text-white/90">5,000+</strong> students worldwide
                  </p>
                  <div className="flex items-center gap-5 text-xs text-white/60 ml-auto">
                    <a
                      href="tel:+923001234567"
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Phone size={11} /> +92 300 123 4567
                    </a>
                    <button
                      onClick={() => setConsultOpen(true)}
                      className="text-gold hover:text-gold-light font-semibold transition-colors"
                    >
                      Free Consultation →
                    </button>
                    <a
                      href={process.env.NEXT_PUBLIC_CRM_URL || "/admin"}
                      className="flex items-center gap-1 hover:text-white/80 transition-colors"
                    >
                      <Lock size={10} /> Staff Portal
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Main nav bar ──────────────────────────────────────────── */}
        <div className="container-gtc">
          <div className="flex items-center justify-between h-[64px] lg:h-[68px]">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
              aria-label="GlobeTrek Consultants — Home"
            >
              <Image
                src="/GTCLogo.jpg"
                alt="GlobeTrek Consultants"
                width={36}
                height={36}
                className="w-9 h-9 rounded-xl object-cover shadow-sm"
                priority
              />
              <div className="leading-tight">
                <span
                  className={cn(
                    "font-bold text-[17px] tracking-tight block font-display transition-colors",
                    isTransparent ? "text-white" : "text-navy",
                  )}
                >
                  GlobeTrek
                </span>
                <span
                  className={cn(
                    "text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors",
                    isTransparent ? "text-white/55" : "text-navy/40",
                  )}
                >
                  Consultants
                </span>
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">

              {/* Destinations mega menu trigger */}
              <button
                onClick={() => setMegaOpen((o) => !o)}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                className={cn(
                  "flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors relative",
                  isTransparent
                    ? "text-white/85 hover:text-white hover:bg-white/10"
                    : destActive
                      ? "text-navy font-semibold"
                      : "text-navy/70 hover:text-navy hover:bg-surface",
                  megaOpen && !isTransparent && "bg-surface text-navy",
                )}
              >
                Destinations
                <ChevronDown
                  size={14}
                  className={cn("transition-transform duration-200", megaOpen && "rotate-180")}
                />
                {/* Active indicator */}
                {destActive && !isTransparent && (
                  <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                )}
              </button>

              {/* Regular nav links */}
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                      isTransparent
                        ? "text-white/85 hover:text-white hover:bg-white/10"
                        : active
                          ? "text-navy font-semibold"
                          : "text-navy/70 hover:text-navy hover:bg-surface",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                    {/* Active dot indicator */}
                    {active && !isTransparent && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA cluster */}
            <div className="hidden lg:flex items-center gap-2">

              {/* Search icon */}
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search (Ctrl+K)"
                title="Search (Ctrl+K)"
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                  isTransparent
                    ? "text-white/75 hover:text-white hover:bg-white/10"
                    : "text-navy/55 hover:text-navy hover:bg-surface",
                )}
              >
                <Search size={18} />
              </button>

              {/* Staff Portal */}
              <a
                href={process.env.NEXT_PUBLIC_CRM_URL || "/admin"}
                className={cn(
                  "hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                  isTransparent
                    ? "border-white/20 text-white/60 hover:text-white hover:bg-white/10"
                    : "border-border text-navy/45 hover:text-navy hover:bg-surface",
                )}
                title="Staff login"
              >
                <Lock size={12} />
                Staff
              </a>

              {/* WhatsApp (xl only) */}
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "hidden xl:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors",
                  isTransparent
                    ? "border-white/25 text-white/85 hover:text-white hover:bg-white/10"
                    : "border-border text-navy/70 hover:text-navy hover:bg-surface",
                )}
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current shrink-0" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>

              {/* Free Consultation button (opens modal) */}
              <button
                onClick={() => setConsultOpen(true)}
                className={cn(
                  "px-5 py-2 rounded-lg text-sm font-semibold transition-all",
                  isTransparent
                    ? "bg-gold hover:bg-gold-light text-white shadow-lg"
                    : "bg-navy hover:bg-navy-dark text-white shadow-sm",
                )}
              >
                Free Consultation
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                "lg:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-navy hover:bg-surface",
              )}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* ── Destinations Mega Menu ─────────────────────────────────── */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              key="mega"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute left-0 right-0 top-full bg-white border-b border-border shadow-2xl"
            >
              <div className="container-gtc py-8">
                {/* Mega header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-1">
                      Study Abroad Destinations
                    </p>
                    <h3 className="text-xl font-bold text-navy font-display">
                      Where do you want to study?
                    </h3>
                  </div>
                  <Link
                    href="/destinations"
                    onClick={() => setMegaOpen(false)}
                    className="text-sm font-medium text-gtc-blue hover:text-navy flex items-center gap-1 transition-colors"
                  >
                    View all destinations →
                  </Link>
                </div>

                {/* Destination grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {DESTINATIONS.map((dest) => (
                    <Link
                      key={dest.country}
                      href={dest.href}
                      onClick={() => setMegaOpen(false)}
                      className="group p-4 rounded-xl border border-border hover:border-navy/25 hover:bg-surface hover:shadow-sm transition-all"
                    >
                      <div className="text-3xl mb-3 leading-none">{dest.flag}</div>
                      <p className="font-semibold text-navy text-sm mb-1 group-hover:text-gtc-blue transition-colors">
                        {dest.country}
                      </p>
                      <p className="text-xs text-navy/45 mb-3 leading-snug">{dest.tagline}</p>
                      <ul className="space-y-1.5">
                        {dest.universities.map((u) => (
                          <li key={u} className="text-xs text-navy/55 flex items-start gap-1.5">
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                            {u}
                          </li>
                        ))}
                      </ul>
                    </Link>
                  ))}
                </div>

                {/* Bottom promo strip */}
                <div className="mt-7 pt-5 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <p className="text-sm text-navy/55">
                    Not sure which country suits you?{" "}
                    <button
                      onClick={() => { setMegaOpen(false); setConsultOpen(true); }}
                      className="text-gtc-blue font-semibold hover:underline"
                    >
                      Ask a counsellor
                    </button>
                  </p>
                  <button
                    onClick={() => { setMegaOpen(false); setConsultOpen(true); }}
                    className="flex-shrink-0 px-5 py-2 rounded-lg text-sm font-semibold bg-navy hover:bg-navy-dark text-white transition-colors"
                  >
                    Book Free Consultation
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile nav drawer ─────────────────────────────────────── */}
      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        destinations={DESTINATIONS}
        navLinks={NAV_LINKS}
        currentPath={pathname}
        onConsultation={() => { setMobileOpen(false); setConsultOpen(true); }}
      />

      {/* ── Search modal ──────────────────────────────────────────── */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* ── Consultation modal ────────────────────────────────────── */}
      <ConsultationModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
      />
    </>
  );
}
