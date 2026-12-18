import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-py">
      <div className="container-gtc max-w-xl mx-auto text-center pt-24">
        <p className="text-6xl font-display font-bold text-gold mb-4">404</p>
        <h1 className="text-2xl font-bold text-navy font-display mb-3">We couldn&apos;t find that page</h1>
        <p className="text-sm text-navy/60 mb-8 leading-relaxed">
          The link may be old or mistyped. Try searching for a degree instead — it only takes a few seconds.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-colors"
          >
            <Search size={15} /> Search programs
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl border border-border text-navy font-semibold text-sm hover:bg-surface transition-colors"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
