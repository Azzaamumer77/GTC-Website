import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function CtaBannerSection() {
  return (
    <section className="relative overflow-hidden bg-navy-gradient py-20">
      {/* Orbs */}
      <div aria-hidden className="absolute top-[-20%] right-[-5%] w-96 h-96 rounded-full bg-gtc-blue opacity-25 blur-[100px] pointer-events-none" />
      <div aria-hidden className="absolute bottom-[-20%] left-[-5%]  w-80 h-80 rounded-full bg-teal   opacity-20 blur-[80px]  pointer-events-none" />

      <div className="container-gtc relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gold mb-3">
            Start Today — It&apos;s Free
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-5">
            Your Dream University
            <br className="hidden sm:block" />
            Is One Conversation Away
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Book a free, no-obligation consultation with one of our certified
            counsellors and get a personalised roadmap to study abroad.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gold hover:bg-gold-light text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 w-full sm:w-auto justify-center"
            >
              Book Free Consultation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/25 hover:border-white/50 text-white hover:bg-white/10 font-semibold text-sm transition-all w-full sm:w-auto justify-center backdrop-blur-sm"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>

          {/* Micro trust signals */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/35">
            {[
              "No hidden fees",
              "Same-day response",
              "Free expert guidance",
              "Admission to visa support",
            ].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-gold" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
