import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import Link from "next/link";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", axes: ["SOFT", "opsz"], style: ["normal", "italic"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Nocturne — Pleasure, considered",
  description: "Beautifully made intimate wellness, delivered discreetly.",
  robots: { index: false, follow: false }, // flip when going live
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} data-discreet="off">
      <body>
        <Providers>
          <a href="#main" className="skip">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <footer className="footer">
            <div className="footer__brand">
              <span className="display-md">Nocturne</span>
              <p className="muted">Pleasure, considered. Designed for every body, shipped in plain packaging.</p>
            </div>
            <div className="footer__cols">
              <div>
                <h4>Shop</h4>
                <Link href="/shop">All products</Link>
                <Link href="/shop?category=sets">Gift sets</Link>
                <Link href="/shop?category=wellness">Wellness</Link>
              </div>
              <div>
                <h4>Care</h4>
                <a href="#privacy">Privacy promise</a>
                <a href="#">Shipping & returns</a>
                <a href="#">Material guide</a>
              </div>
            </div>
            <p className="fine footer__fine">Tip: press <kbd>D</kbd> anywhere to switch discreet mode. 18+ only. © {new Date().getFullYear()} Nocturne</p>
          </footer>
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
