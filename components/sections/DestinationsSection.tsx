import Link from "next/link";
import { ArrowRight } from "lucide-react";

const WA_LINK = "https://wa.me/923238489843";

const DESTINATIONS = [
  {
    flag: "🇹🇷",
    country: "Turkey",
    href: "/destinations/turkey",
    tagline: "World-class universities, rich heritage",
    highlights: ["Istanbul University", "METU", "Bogazici University"],
    color: "from-[#C8180A] to-[#E85B10]",
    stats: "8 Partner Universities",
  },
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    href: "/destinations/uk",
    tagline: "Centuries of academic excellence",
    highlights: ["University of Manchester", "University of Leeds", "Sheffield Hallam"],
    color: "from-[#012169] to-[#C8102E]",
    stats: "12 Partner Universities",
  },
  {
    flag: "🇲🇾",
    country: "Malaysia",
    href: "/destinations/malaysia",
    tagline: "Affordable quality in Asia",
    highlights: ["University of Malaya", "UPM", "HELP University"],
    color: "from-[#CC0001] to-[#006847]",
    stats: "10 Partner Universities",
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    href: "/destinations/canada",
    tagline: "Innovation meets multicultural life",
    highlights: ["University of Toronto", "UBC", "McMaster"],
    color: "from-[#FF0000] to-[#CC0000]",
    stats: "6 Partner Universities",
  },
  {
    flag: "🇪🇺",
    country: "Europe",
    href: "/destinations/europe",
    tagline: "Diverse pathways across EU nations",
    highlights: ["University of Vienna", "Prague Charles Uni", "Jagiellonian"],
    color: "from-[#003399] to-[#FFCC00]",
    stats: "14 Partner Universities",
  },
];

export default function DestinationsSection() {
  return (
    <section className="section-py bg-surface">
      <div className="container-gtc">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              Study Destinations
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy font-display leading-tight">
              Where Will You Study?
            </h2>
          </div>
          <Link
            href="/destinations"
            className="flex items-center gap-1.5 text-sm font-semibold text-gtc-blue hover:text-navy transition-colors flex-shrink-0"
          >
            View all destinations <ArrowRight size={15} />
          </Link>
        </div>

        {/* Grid: 2 large + 3 small */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DESTINATIONS.map((dest, i) => (
            <Link
              key={dest.country}
              href={dest.href}
              className={`group relative rounded-2xl overflow-hidden border border-border bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                i < 2 ? "lg:row-span-1" : ""
              }`}
            >
              {/* Flag banner */}
              <div
                className={`h-2 w-full bg-gradient-to-r ${dest.color}`}
                aria-hidden
              />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{dest.flag}</span>
                  <span className="text-[11px] font-semibold text-white bg-navy px-2.5 py-1 rounded-full">
                    {dest.stats}
                  </span>
                </div>
                <h3 className="font-bold text-navy text-lg mb-1 font-display">{dest.country}</h3>
                <p className="text-sm text-navy/50 mb-4 leading-snug">{dest.tagline}</p>

                <ul className="space-y-1.5 mb-5">
                  {dest.highlights.map((u) => (
                    <li key={u} className="flex items-center gap-2 text-xs text-navy/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {u}
                    </li>
                  ))}
                </ul>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-gtc-blue group-hover:gap-2 transition-all">
                  Explore programs <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <p className="text-sm text-navy/50 mb-4">
            Not sure which country is right for you?
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5"
          >
            Talk to a Counsellor <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
