import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Lexend } from "next/font/google";
import Link from "next/link";
import Providers from "@/components/Providers";
import { PREFS_KEY } from "@/lib/prefs";
import Header from "@/components/Header";
import "./globals.css";

// Atkinson Hyperlegible was designed for low-vision readers; Lexend for reading proficiency.
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-body" });
const display = Lexend({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: { default: "Within Reach | Sexual wellbeing training for people with a physical or intellectual disability", template: "%s | Within Reach" },
  description:
    "Accessible training for people with a physical or intellectual disability on bodies, relationships, consent and sex toys, commissioned by disability and care organisations.",
  robots: { index: false, follow: false }, // flip when going live
};

// Applies saved reading preferences before first paint.
const prefsScript = `try{var p=JSON.parse(localStorage.getItem("${PREFS_KEY}")||"{}"),d=document.documentElement.dataset;d.size=String(p.size||0);d.contrast=p.contrast?"high":"normal";d.readable=p.readable?"on":"off";d.motion=p.motion===false?"off":"on"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} data-size="0" data-contrast="normal" data-readable="off" data-motion="on" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <Providers>
          <a href="#main" className="skip">
            Skip to main content
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <footer className="footer">
            <div className="wrap footer__grid">
              <div>
                <p className="footer__brand">Within Reach</p>
                <p>Sexual wellbeing training for people with a physical or intellectual disability, delivered with disability and care organisations.</p>
              </div>
              <nav aria-label="Footer">
                <h2 className="footer__h">Services</h2>
                <Link href="/services#people-supported">Training for people with a physical or intellectual disability</Link>
                <Link href="/services#staff">Support staff training</Link>
                <Link href="/services#leadership">For organisations</Link>
              </nav>
              <nav aria-label="Resources">
                <h2 className="footer__h">Resources</h2>
                <Link href="/articles">Articles</Link>
                <Link href="/accessibility">Accessibility statement</Link>
                <Link href="/contact">Contact us</Link>
              </nav>
            </div>
            <div className="wrap footer__fine">
              <p>Educational content for adults. Easy Read, large print, audio and BSL versions available on request.</p>
              <p>© {new Date().getFullYear()} Within Reach</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
