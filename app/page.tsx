import Link from "next/link";
import { PackageCard } from "@/components/Cards";
import { listPackages } from "@/lib/content";

export const dynamic = "force-dynamic";

// TODO: add the real email address and phone number once they exist.
const CONTACT = [
  { t: "Email", d: "Reply within two working days" },
  { t: "Phone or text relay", d: "Monday to Friday, 9:00 to 17:00" },
  { t: "Video call", d: "With a BSL interpreter on request" },
];

export default async function Home() {
  const packages = await listPackages();
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="kicker">For disability services and the people they support</p>
            <h1>Sexual wellbeing training for disabled people.</h1>
            <p className="lede">
              Accessible courses on bodies, relationships, consent and sex toys for people with physical, learning and sensory disabilities, including
              Down syndrome, autism and dyslexia. Taught by specialist trainers and booked by care providers, councils, charities or through a personal
              budget.
            </p>
            <div className="actions">
              <Link href="/contact" className="btn btn--primary">
                Book a free discovery call
              </Link>
              <Link href="/services" className="btn btn--secondary">
                See our services
              </Link>
            </div>
          </div>
          <HeroArt />
        </div>
        <div className="wrap">
          <ul className="formats" aria-label="Ways we deliver training">
            {["Easy Read", "Picture symbols", "BSL", "Audio", "Large print", "On site", "Online", "1:1 home visits"].map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="courses">
        <div className="wrap">
          <div className="section-head">
            <h2 id="courses" className="section-title">
              Our courses
            </h2>
            <Link href="/services" className="link-arrow">
              All services
            </Link>
          </div>
          <div className="grid grid--4">
            {packages
              .filter((p) => p.audience === "people-supported")
              .map((p) => (
                <PackageCard key={p.slug} p={p} />
              ))}
          </div>
        </div>
      </section>

      <section id="contact" className="band cta" aria-labelledby="cta">
        <div className="wrap cta__box">
          <div>
            <h2 id="cta" className="section-title">
              Get in touch
            </h2>
            <p>Tell us about your service or the person you support. We reply within two working days, in the way that works for you.</p>
            <ul className="contact-ways">
              {CONTACT.map((c) => (
                <li key={c.t}>
                  <strong>{c.t}</strong> {c.d}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/contact" className="btn btn--accent">
            Send us a message
          </Link>
        </div>
      </section>
    </>
  );
}

/** Illustration: three people with different disabilities (physical, learning, sensory)
 *  sharing a conversation, with an Easy Read picture card and symbols. */
function HeroArt() {
  return (
    <div className="hero__art" aria-hidden>
      <svg viewBox="0 0 480 440">
        <rect x="20" y="30" width="440" height="380" rx="28" fill="var(--sand)" />
        <circle cx="140" cy="270" r="105" fill="var(--accent-soft)" />
        <circle cx="350" cy="190" r="100" fill="var(--brand-soft)" />

        {/* person using a wheelchair */}
        <g fill="var(--brand)">
          <circle cx="118" cy="182" r="24" />
          <path d="M98 214h38l9 62h-44z" />
        </g>
        <circle cx="128" cy="318" r="46" fill="none" stroke="var(--brand)" strokeWidth="11" />
        <path d="M144 276h32l16 50" stroke="var(--brand)" strokeWidth="11" strokeLinecap="round" fill="none" />

        {/* person holding an Easy Read picture card */}
        <g fill="var(--accent)">
          <circle cx="250" cy="150" r="25" />
          <path d="M224 186h52l12 112h-22l-6 86h-26l-6-86h-22z" />
        </g>
        <g transform="translate(196 222) rotate(-6)">
          <rect width="70" height="56" rx="8" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="20" cy="20" r="8" fill="var(--brand)" />
          <path d="M14 38h42M14 46h28" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          <path d="M44 14l6 6 10-10" stroke="var(--accent)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* third person, signing / gesturing */}
        <g fill="var(--ink)">
          <circle cx="370" cy="168" r="24" />
          <path d="M346 202h48l10 100h-20l-5 82h-24l-5-82h-20z" />
        </g>
        <path d="M394 214l30-30" stroke="var(--ink)" strokeWidth="11" strokeLinecap="round" />
        <circle cx="428" cy="180" r="9" fill="var(--ink)" />

        {/* shared speech bubble with picture symbols */}
        <path d="M262 52h116a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-72l-20 18v-18h-24a16 16 0 0 1-16-16v-44a16 16 0 0 1 16-16z" fill="#fff" stroke="var(--line)" strokeWidth="2" />
        <path d="M290 80c-6-11-24-7-24 5 0 11 24 23 24 23s24-12 24-23c0-12-18-16-24-5z" fill="var(--accent)" />
        <circle cx="342" cy="90" r="16" fill="none" stroke="var(--brand)" strokeWidth="5" />
        <path d="M335 86h.01M349 86h.01" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" />
        <path d="M335 96c4 4 10 4 14 0" stroke="var(--brand)" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}
