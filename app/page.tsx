import Link from "next/link";
import { ArticleCard, PackageCard } from "@/components/Cards";
import { listArticles, listPackages } from "@/lib/content";

export const dynamic = "force-dynamic";

const PRINCIPLES = [
  { t: "Rights-based", d: "Disabled people have the same right to information, privacy and a sexual life as anyone else. Our training starts there." },
  { t: "Clear boundaries", d: "Staff learn exactly where support starts and stops, so they can help with confidence and without risk." },
  { t: "Accessible by default", d: "Easy Read, symbols, large print, audio and BSL. Sessions are paced to the people in the room." },
  { t: "Practical", d: "Real scenarios from disability and care services, and hands-on guidance with adaptive aids and equipment." },
];

const STEPS = [
  { t: "Discovery call", d: "A free 30-minute call to understand your service, the people you support and your goals." },
  { t: "Proposal", d: "A tailored plan with packages, formats, timings and a fixed quote." },
  { t: "Delivery", d: "On site or live online, by specialist educators with lived and professional experience." },
  { t: "Follow-up", d: "Resources, a Q&A window and a short report you can use for audits and inspections." },
];

export default async function Home() {
  const [packages, articles] = await Promise.all([listPackages(), listArticles()]);
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="kicker">Training for disability and care organisations</p>
            <h1>Confident, respectful support for sexual wellbeing.</h1>
            <p className="lede">
              We train your teams and educate the people you support on relationships, consent, intimacy aids and pleasure, in formats that work for every
              body and every mind.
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
      </section>

      <section className="band band--tint" aria-labelledby="who">
        <div className="wrap">
          <h2 id="who" className="section-title">
            Who we work with
          </h2>
          <ul className="who">
            <li>Supported living and residential care providers</li>
            <li>Day services and community programmes</li>
            <li>Rehabilitation and spinal injury units</li>
            <li>Occupational therapy and nursing teams</li>
            <li>Disability charities and advocacy groups</li>
            <li>Local authorities and commissioners</li>
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="services">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services" className="section-title">
              Training and education packages
            </h2>
            <Link href="/services" className="link-arrow">
              All services
            </Link>
          </div>
          <div className="grid">
            {packages
              .filter((p) => p.featured)
              .slice(0, 4)
              .map((p) => (
                <PackageCard key={p.slug} p={p} />
              ))}
          </div>
        </div>
      </section>

      <section id="approach" className="band band--brand" aria-labelledby="approach-h">
        <div className="wrap">
          <h2 id="approach-h" className="section-title">
            Our approach
          </h2>
          <div className="principles">
            {PRINCIPLES.map((p) => (
              <div key={p.t} className="principle">
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="how">
        <div className="wrap">
          <h2 id="how" className="section-title">
            How working with us works
          </h2>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <span className="steps__n" aria-hidden>
                  {i + 1}
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="learn">
        <div className="wrap">
          <div className="section-head">
            <h2 id="learn" className="section-title">
              Latest articles
            </h2>
            <Link href="/articles" className="link-arrow">
              All articles
            </Link>
          </div>
          <div className="grid grid--3">
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="band cta" aria-labelledby="cta">
        <div className="wrap cta__box">
          <div>
            <h2 id="cta" className="section-title">
              Let&apos;s talk about your team.
            </h2>
            <p>Tell us about your service and we&apos;ll come back within two working days with ideas and a quote.</p>
          </div>
          <Link href="/contact" className="btn btn--accent">
            Request a proposal
          </Link>
        </div>
      </section>
    </>
  );
}

/** Abstract illustration: overlapping figures and support shapes in the brand palette. */
function HeroArt() {
  return (
    <div className="hero__art" aria-hidden>
      <svg viewBox="0 0 480 440">
        <rect x="20" y="30" width="440" height="380" rx="40" fill="var(--sand)" />
        <circle cx="330" cy="150" r="96" fill="var(--brand-soft)" />
        <circle cx="170" cy="260" r="120" fill="var(--accent-soft)" />
        {/* person using a wheelchair */}
        <g fill="var(--brand)">
          <circle cx="150" cy="150" r="26" />
          <path d="M128 186h40l10 70h-48z" />
        </g>
        <circle cx="160" cy="300" r="52" fill="none" stroke="var(--brand)" strokeWidth="12" />
        <path d="M178 256l36 0 18 56" stroke="var(--brand)" strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* second person */}
        <g fill="var(--accent)">
          <circle cx="320" cy="130" r="26" />
          <path d="M292 168h56l14 120h-24l-8 90h-28l-8-90h-24z" />
        </g>
        {/* speech bubble */}
        <path d="M360 230h70a16 16 0 0 1 16 16v40a16 16 0 0 1-16 16h-40l-20 18v-18h-10a16 16 0 0 1-16-16v-40a16 16 0 0 1 16-16z" fill="#fff" />
        <circle cx="378" cy="266" r="6" fill="var(--brand)" />
        <circle cx="398" cy="266" r="6" fill="var(--brand)" />
        <circle cx="418" cy="266" r="6" fill="var(--brand)" />
        {/* heart */}
        <path d="M236 108c-10-18-38-12-38 8 0 18 38 38 38 38s38-20 38-38c0-20-28-26-38-8z" fill="var(--accent)" />
      </svg>
    </div>
  );
}
