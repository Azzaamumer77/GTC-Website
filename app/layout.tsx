import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#111749",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://globetrekconsultants.com"),
  title: {
    default: "GlobeTrek Consultants — Study Abroad, University Admissions & Visa Experts",
    template: "%s | GlobeTrek Consultants",
  },
  description:
    "Pakistan's trusted study-abroad consultancy. Expert guidance for admissions in Turkey, UK, Malaysia, Canada & Europe. Free consultation available.",
  keywords: [
    "study abroad Pakistan",
    "university admissions consultant",
    "study in Turkey",
    "study in UK",
    "student visa Pakistan",
    "scholarship guidance",
    "GlobeTrek Consultants",
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "GlobeTrek Consultants",
    title: "GlobeTrek Consultants — Study Abroad Experts",
    description:
      "Expert guidance for international university admissions and student visas.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "GlobeTrek Consultants" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GlobeTrek Consultants",
    description: "Pakistan's trusted study-abroad experts.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/GTCLogo.jpg",
    shortcut: "/GTCLogo.jpg",
    apple: "/GTCLogo.jpg",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1a1a2e]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
