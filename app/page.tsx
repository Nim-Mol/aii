import Link from "next/link";
import { ArticleCard, PackageCard } from "@/components/Cards";
import { listArticles, listPackages } from "@/lib/content";

export const dynamic = "force-dynamic";

const PRINCIPLES = [
  { t: "Rights-based", d: "Disabled people have the same right to information, privacy and a sexual life as anyone else. Our courses start there." },
  { t: "Taught by specialists", d: "Our trainers combine sexual health education with disability expertise, and many have lived experience of disability." },
  { t: "Accessible by default", d: "Easy Read, symbols, large print, audio and BSL. Sessions are paced to the people in the room." },
  { t: "Hands-on", d: "Participants handle real, body-safe toys and adaptation aids, and practise skills they can use independently." },
];

const STEPS = [
  { t: "Discovery call", d: "A free 30-minute call about the people you support, their needs and your goals." },
  { t: "Proposal", d: "A tailored plan with courses, formats, group sizes and a fixed quote." },
  { t: "Training", d: "Courses run at your service, online or in people's homes, paced to each participant." },
  { t: "Follow-up", d: "Take-home resources for participants and an outcome report for your organisation." },
];

export default async function Home() {
  const [packages, articles] = await Promise.all([listPackages(), listArticles()]);
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__text">
            <p className="kicker">For disability services and the people they support</p>
            <h1>Sexual wellbeing training for disabled people.</h1>
            <p className="lede">
              Accessible courses on bodies, relationships, consent and sex toys, taught by specialist trainers. Commissioned by care providers, councils
              and charities, or booked through a personal budget.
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
            {["Easy Read", "BSL", "Audio", "Large print", "On site", "Online", "1:1 home visits"].map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="who">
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
              Our courses
            </h2>
            <Link href="/services" className="link-arrow">
              All services
            </Link>
          </div>
          <div className="grid grid--3">
            {packages
              .filter((p) => p.featured)
              .slice(0, 3)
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
              Offer our training to the people you support.
            </h2>
            <p>Tell us about your service and we&apos;ll reply within two working days with a plan and a quote.</p>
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
