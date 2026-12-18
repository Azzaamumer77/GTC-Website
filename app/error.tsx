"use client";

import Link from "next/link";

export default function Error({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <section className="section-py">
      <div className="container-gtc max-w-xl mx-auto text-center pt-24">
        <h1 className="text-2xl font-bold text-navy font-display mb-3">Something went wrong</h1>
        <p className="text-sm text-navy/60 mb-8 leading-relaxed">
          Sorry — this page failed to load. Please try again, or contact us and we&apos;ll help directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => unstable_retry()}
            className="px-6 py-3 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm transition-colors"
          >
            Try again
          </button>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl border border-border text-navy font-semibold text-sm hover:bg-surface transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
