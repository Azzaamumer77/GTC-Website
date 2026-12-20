import {
  Award,
  BadgeCheck,
  Clock,
  GraduationCap,
  HeartHandshake,
  Plane,
} from "lucide-react";
import { PROGRAMS } from "@/lib/programs-data";

/* Real partner universities, taken from the program catalogue */
const PARTNER_NAMES = [...new Set(PROGRAMS.map((p) => p.universityName))].sort();

const PILLARS = [
  {
    icon: BadgeCheck,
    title: "Dedicated Counsellors",
    body: "A dedicated counsellor guides you personally through every step, from choosing a program to arriving in Turkey.",
    color: "text-gtc-blue bg-gtc-blue/10",
  },
  {
    icon: Award,
    title: "Careful Visa Preparation",
    body: "Meticulous documentation checks and pre-interview coaching, so your visa application is complete and well prepared.",
    color: "text-gold bg-gold/10",
  },
  {
    icon: GraduationCap,
    title: "Partner Universities in Turkey",
    body: "Direct partnerships with universities across Istanbul and Turkey — no middlemen, better offers.",
    color: "text-teal bg-teal/10",
  },
  {
    icon: HeartHandshake,
    title: "End-to-End Support",
    body: "From course selection and application to visa filing, accommodation, and airport pickup — we handle it all.",
    color: "text-navy bg-navy/10",
  },
  {
    icon: Clock,
    title: "Fast Processing",
    body: "Average application turnaround in 3–5 business days. Dedicated counsellor available 6 days a week.",
    color: "text-gtc-blue bg-gtc-blue/10",
  },
  {
    icon: Plane,
    title: "Pre-Departure Briefing",
    body: "We prepare every student with a full cultural, academic, and logistical briefing before they board the plane.",
    color: "text-gold bg-gold/10",
  },
];

export default function WhyUsSection() {
  return (
    <section className="section-py bg-white">
      <div className="container-gtc">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
            Why GlobeTrek?
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy font-display mb-4">
            Your Partner for Studying in Turkey
          </h2>
          <p className="text-navy/55 text-base leading-relaxed">
            Direct partnerships with Turkish universities, a searchable catalogue of
            over a thousand programs, and one team guiding you from application to
            arrival.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group p-7 rounded-2xl border border-border hover:border-navy/20 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${p.color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-navy text-base mb-2">{p.title}</h3>
                <p className="text-sm text-navy/55 leading-relaxed">{p.body}</p>
              </div>
            );
          })}
        </div>

        {/* Trust logos row */}
        <div className="mt-14 pt-10 border-t border-border">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-navy/30 mb-7">
            Partner Universities in Turkey
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PARTNER_NAMES.map((name) => (
              <span
                key={name}
                className="text-xs font-semibold text-navy/60 tracking-wide border border-navy/15 px-3.5 py-1.5 rounded-lg"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
