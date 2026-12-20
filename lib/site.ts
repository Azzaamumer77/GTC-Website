/**
 * Single source of truth for contact details.
 * Change them here (or via env vars) — every page, the header, footer and
 * WhatsApp buttons read from this file.
 */
const digits = (s: string) => s.replace(/\D/g, "");

/** International format, e.g. "+92 323 8489843" */
export const PHONE_DISPLAY = process.env.NEXT_PUBLIC_PHONE ?? "+92 323 8489843";
/** Digits only, e.g. "923238489843" (used in wa.me and tel: links) */
export const PHONE_DIGITS  = digits(PHONE_DISPLAY);

export const EMAIL   = process.env.NEXT_PUBLIC_EMAIL   ?? "info@globetrekconsultants.com";
export const ADDRESS = process.env.NEXT_PUBLIC_ADDRESS ?? "Office 12, Plaza 27, Gulberg III, Lahore";
export const CAREERS_EMAIL = "careers@globetrekconsultants.com";

export const TEL_HREF = `tel:+${PHONE_DIGITS}`;

/** WhatsApp chat link, optionally with a pre-filled message. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${PHONE_DIGITS}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
