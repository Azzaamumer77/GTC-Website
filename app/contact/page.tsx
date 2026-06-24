import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import InquiryForm from "@/components/forms/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — GlobeTrek Consultants",
  description:
    "Get in touch with GlobeTrek Consultants. Our counsellors are available Mon–Sat to guide you through every step of your study-abroad journey.",
  alternates: { canonical: "/contact" },
};

/* ── Contact details ────────────────────────────────────────────── */
const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: "Phone",
    value: "+92 300 123 4567",
    sub: "Mon – Sat, 9 am – 6 pm PKT",
    href: "tel:+923001234567",
  },
  {
    icon: "whatsapp" as const,
    label: "WhatsApp",
    value: "+92 323 848 9843",
    sub: "Quick replies, all week",
    href: "https://wa.me/923238489843",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@globetrekconsultants.com",
    sub: "We reply within 24 hours",
    href: "mailto:info@globetrekconsultants.com",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Office 12, Plaza 27, Gulberg III, Lahore",
    sub: null,
    href: null,
  },
];

const WHATSAPP_ICON = (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ── Stats row ──────────────────────────────────────────────────── */
const STATS = [
  { value: "5,000+", label: "Students Helped" },
  { value: "10+",    label: "Years Experience" },
  { value: "24 hrs", label: "Response Time"    },
  { value: "98%",    label: "Visa Success Rate" },
];

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-16">
        <div className="container-gtc text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">
            Get in Touch
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-4">
            We&apos;re Here to Help
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Whether you have a question about admissions, scholarships, or visas — our counsellors are ready to guide you every step of the way.
          </p>
        </div>

        {/* Stats strip */}
        <div className="container-gtc mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-white font-display">{s.value}</p>
                <p className="text-xs text-white/45 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main content ─────────────────────────────────────────── */}
      <section className="section-py bg-surface">
        <div className="container-gtc">
          <div className="grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-16 items-start">

            {/* ── Left: contact info ───────────────────────────── */}
            <div className="space-y-6 lg:sticky lg:top-28">

              <div>
                <h2 className="text-2xl font-bold text-navy font-display mb-2">
                  Reach Us Directly
                </h2>
                <p className="text-navy/55 text-sm leading-relaxed">
                  Prefer talking to a real person? Contact us via phone or WhatsApp. Our team speaks Urdu and English.
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-3">
                {CONTACT_ITEMS.map((item) => {
                  const IconComp = item.icon === "whatsapp" ? null : item.icon;
                  const inner = (
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-border hover:border-navy/20 hover:shadow-sm transition-all">
                      <span className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center flex-shrink-0 text-navy/50">
                        {item.icon === "whatsapp" ? WHATSAPP_ICON : IconComp && <IconComp size={18} />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-navy/35 mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-navy leading-snug break-all">
                          {item.value}
                        </p>
                        {item.sub && (
                          <p className="text-xs text-navy/40 mt-0.5">{item.sub}</p>
                        )}
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="block group"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label}>{inner}</div>
                  );
                })}
              </div>

              {/* Office hours */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-gold/5 border border-gold/20">
                <Clock size={16} className="text-gold flex-shrink-0" />
                <div>
                  <p className="text-xs font-bold text-navy/70">Office Hours</p>
                  <p className="text-sm text-navy/60">Monday – Saturday &nbsp;·&nbsp; 9:00 am – 6:00 pm PKT</p>
                </div>
              </div>
            </div>

            {/* ── Right: form card ─────────────────────────────── */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-border">
              <div className="mb-6">
                <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-1">
                  Free · No Obligation
                </p>
                <h2 className="text-xl font-bold text-navy font-display">Send Us a Message</h2>
                <p className="text-sm text-navy/50 mt-1">
                  Fill in your details and a counsellor will respond within 24 hours.
                </p>
              </div>
              <InquiryForm variant="contact" />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
