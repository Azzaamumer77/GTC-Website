import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { fetchUniversities } from "@/lib/api";

const WA_LINK = "https://wa.me/923238489843";

/** Turkey-focused: lists the real universities in our catalogue. */
export default async function DestinationsSection() {
  const all = await fetchUniversities({ country: "Turkey" });
  const universities = all
    .filter((u) => u.country === "Turkey")
    .sort((a, b) => b.programsCount - a.programsCount)
    .slice(0, 12);

  return (
    <section className="section-py bg-surface">
      <div className="container-gtc">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold mb-2">
              🇹🇷 Study in Turkey
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy font-display leading-tight">
              Our Partner Universities
            </h2>
          </div>
          <Link
            href="/universities"
            className="flex items-center gap-1.5 text-sm font-semibold text-gtc-blue hover:text-navy transition-colors flex-shrink-0"
          >
            View all universities <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {universities.map((u) => (
            <Link
              key={u.id}
              href={`/universities/${u.slug}`}
              className="group rounded-2xl border border-border bg-white p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="font-bold text-navy text-base font-display leading-snug">{u.name}</h3>
                <span className="text-[11px] font-semibold text-white bg-navy px-2.5 py-1 rounded-full whitespace-nowrap">
                  {u.programsCount} programs
                </span>
              </div>
              <p className="flex items-center gap-1.5 text-sm text-navy/55 mb-4">
                <MapPin size={13} /> {u.city}, Turkey
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gtc-blue group-hover:gap-2 transition-all">
                Explore programs <ArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-navy/50 mb-4">Not sure which university or program fits you?</p>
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
