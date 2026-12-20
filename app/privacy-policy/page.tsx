import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How GlobeTrek Consultants collects, uses and protects the information you share through our website and forms.",
  alternates: { canonical: "/privacy-policy" },
};

const UPDATED = "December 2026";

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Who we are",
    body: (
      <p>
        GlobeTrek Consultants (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a study-abroad consultancy
        based in Lahore, Pakistan, specialising in admissions to universities in Turkey. This policy explains
        what we do with the information you give us through globetrekconsultants.com.
      </p>
    ),
  },
  {
    title: "2. Information we collect",
    body: (
      <>
        <p>We collect only what you choose to submit:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>
            <strong>Inquiry, consultation and application forms:</strong> your name, phone / WhatsApp number,
            email address, preferred destination, university, program of interest and any message you write.
          </li>
          <li><strong>Newsletter sign-up:</strong> your email address.</li>
          <li>
            <strong>Technical data:</strong> if analytics is enabled, standard usage information such as pages
            viewed, device and browser type, and approximate location (see &ldquo;Cookies and analytics&rdquo;).
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. How we use it",
    body: (
      <ul className="list-disc pl-5 space-y-1">
        <li>To contact you about your inquiry, usually within 24 hours.</li>
        <li>To advise you on programs, scholarships, admission and visa requirements.</li>
        <li>To process your application if you decide to proceed.</li>
        <li>To send newsletter updates, only if you subscribed (you can opt out at any time).</li>
        <li>To improve our website and services.</li>
      </ul>
    ),
  },
  {
    title: "4. Where your information is stored and who sees it",
    body: (
      <p>
        Form submissions are stored in our customer-management system (CRM), which is accessible only to
        authorised GlobeTrek staff. We do <strong>not</strong> sell your personal information. We share it with
        a university or embassy only when you ask us to apply on your behalf, and with service providers who
        help us operate the website and CRM, under appropriate confidentiality obligations.
      </p>
    ),
  },
  {
    title: "5. Cookies and analytics",
    body: (
      <p>
        Our website may use analytics tools (such as Google Analytics or Meta Pixel) to understand how visitors
        use the site. These tools may set cookies. You can block or delete cookies in your browser settings.
        Links to WhatsApp, social networks and university websites take you to third-party services governed
        by their own privacy policies.
      </p>
    ),
  },
  {
    title: "6. How long we keep it",
    body: (
      <p>
        We keep your information for as long as needed to respond to you and to provide our services, and
        afterwards for as long as we are legally or administratively required to. You can ask us to delete it
        at any time.
      </p>
    ),
  },
  {
    title: "7. Your rights",
    body: (
      <p>
        You can ask to see the information we hold about you, correct it, delete it, or stop receiving
        marketing messages. Email us at{" "}
        <a href={`mailto:${EMAIL}`} className="text-gtc-blue underline">{EMAIL}</a> and we will respond
        promptly.
      </p>
    ),
  },
  {
    title: "8. Security",
    body: (
      <p>
        We take reasonable technical and organisational steps to protect your information. No online service
        can be guaranteed 100% secure, so please do not send sensitive documents (such as passport scans)
        through the website forms; our counsellors will tell you how to share them safely.
      </p>
    ),
  },
  {
    title: "9. Changes to this policy",
    body: <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>,
  },
  {
    title: "10. Contact",
    body: (
      <p>
        GlobeTrek Consultants, {ADDRESS}, Pakistan · <a href={`mailto:${EMAIL}`} className="text-gtc-blue underline">{EMAIL}</a>
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-navy-gradient pt-32 lg:pt-36 pb-14">
        <div className="container-gtc text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gold/80 mb-3">Legal</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white font-display leading-tight mb-3">Privacy Policy</h1>
          <p className="text-white/55 text-sm">Last updated: {UPDATED}</p>
        </div>
      </section>

      <section className="section-py bg-surface">
        <div className="container-gtc max-w-3xl">
          <div className="bg-white border border-border rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-navy/75 leading-relaxed">
            {SECTIONS.map((s) => (
              <div key={s.title}>
                <h2 className="text-base font-bold text-navy font-display mb-2">{s.title}</h2>
                {s.body}
              </div>
            ))}
          </div>
          <p className="text-center mt-6 text-xs text-navy/45">
            Questions? <Link href="/contact" className="text-gtc-blue hover:underline">Contact us</Link>
          </p>
        </div>
      </section>
    </>
  );
}
