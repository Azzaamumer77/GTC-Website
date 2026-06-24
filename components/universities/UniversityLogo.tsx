"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/* Maps universityId → domain for Google Favicon API */
export const UNIVERSITY_DOMAINS: Record<string, string> = {
  // Original universities
  iu:        "istanbul.edu.tr",
  bku:       "beykent.edu.tr",
  iszu:      "izu.edu.tr",
  ankaru:    "ankara.edu.tr",
  uom:       "manchester.ac.uk",
  uleeds:    "leeds.ac.uk",
  shu:       "shu.ac.uk",
  ubrad:     "bradford.ac.uk",
  um:        "um.edu.my",
  upm:       "upm.edu.my",
  help:      "help.edu.my",
  inti:      "newinti.edu.my",
  uoft:      "utoronto.ca",
  mac:       "mcmaster.ca",
  tmu:       "torontomu.ca",
  muw:       "wum.edu.pl",
  uj:        "uj.edu.pl",
  "tu-wien": "tuwien.at",
  wu:        "wu.ac.at",
  cu:        "vse.cz",
  // Istanbul universities from 2026-2027 data
  iku:       "kent.edu.tr",
  uskudar:   "uskudar.edu.tr",
  beykoz:    "beykoz.edu.tr",
  itu:       "ticaret.edu.tr",
  fbu:       "fbu.edu.tr",
  atlas:     "atlas.edu.tr",
  khas:      "khas.edu.tr",
  gelisim:   "gelisim.edu.tr",
  medipol:   "medipol.edu.tr",
  halic:     "halic.edu.tr",
  istinye:   "istinye.edu.tr",
  biruni:    "biruni.edu.tr",
};

/* Derive a clean domain from a stored website URL (fallback when not in the map) */
function domainFromWebsite(website?: string | null): string | null {
  if (!website) return null;
  try {
    const u = new URL(website.startsWith("http") ? website : `https://${website}`);
    return u.hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

type Props = {
  id:        string;
  initials:  string;
  color:     string;          /* Tailwind bg class for fallback */
  size?:     "sm" | "md";    /* sm = 44px (programs), md = 56px (universities) */
  logoUrl?:  string | null;  /* uploaded logo from backend (highest priority) */
  website?:  string | null;  /* used to derive favicon when no upload exists */
};

export default function UniversityLogo({ id, initials, color, size = "md", logoUrl, website }: Props) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [favFailed,  setFavFailed]  = useState(false);
  const domain = UNIVERSITY_DOMAINS[id] ?? domainFromWebsite(website);

  const dim    = size === "sm" ? "w-11 h-11" : "w-14 h-14";
  const radius = "rounded-2xl";
  const text   = size === "sm" ? "text-xs"  : "text-base";

  /* 1 — Actual uploaded logo from the backend (native <img>: works for any host) */
  if (logoUrl && !logoFailed) {
    return (
      <div className={cn(dim, radius, "flex items-center justify-center flex-shrink-0 bg-white border border-border shadow-sm overflow-hidden p-1.5")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={initials}
          className="w-full h-full object-contain"
          onError={() => setLogoFailed(true)}
          loading="lazy"
        />
      </div>
    );
  }

  /* 2 — Favicon from the institution's website */
  if (domain && !favFailed) {
    return (
      <div className={cn(dim, radius, "flex items-center justify-center flex-shrink-0 bg-white border border-border shadow-sm overflow-hidden p-1.5")}>
        <Image
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=256`}
          alt={initials}
          width={size === "sm" ? 36 : 44}
          height={size === "sm" ? 36 : 44}
          className="w-full h-full object-contain"
          onError={() => setFavFailed(true)}
          unoptimized
        />
      </div>
    );
  }

  /* 3 — Initials placeholder */
  return (
    <div className={cn(dim, radius, "flex items-center justify-center text-white font-bold flex-shrink-0", text, color)}>
      {initials}
    </div>
  );
}
