import Link from "next/link";
import { notFound } from "next/navigation";
import { getPackage } from "@/lib/content";
import { AUDIENCES, formatPrice } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPackage((await params).slug);
  return { title: p?.name ?? "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPackage((await params).slug);
  if (!p) notFound();
  return (
    <div className="page">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/services">Services</Link> <span aria-hidden>/</span>{" "}
          <Link href={`/services#${p.audience}`}>{AUDIENCES[p.audience].label}</Link>
        </nav>
        <div className="detail">
          <div className="detail__main">
            <p className="kicker">{AUDIENCES[p.audience].label}</p>
            <h1>{p.name}</h1>
            <p className="lede">{p.summary}</p>
            <p>{p.description}</p>

            <h2 className="h3">What changes for your service</h2>
            <ul className="ticks">
              {p.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>

            <h2 className="h3">What&apos;s included</h2>
            <ul className="ticks">
              {p.includes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <aside className="detail__side" aria-label="Package summary">
            <p className="detail__price">{p.price_cents ? <>From {formatPrice(p.price_cents)}</> : p.price_note}</p>
            {p.price_cents > 0 && <p className="muted">{p.price_note}, excl. VAT</p>}
            <dl className="facts facts--stack">
              <div>
                <dt>Length</dt>
                <dd>{p.duration}</dd>
              </div>
              {p.sessions > 0 && (
                <div>
                  <dt>Sessions</dt>
                  <dd>{p.sessions}</dd>
                </div>
              )}
              <div>
                <dt>Format</dt>
                <dd>{p.formats.join(", ")}</dd>
              </div>
              <div>
                <dt>Accessible formats</dt>
                <dd>Easy Read, large print, audio, BSL on request</dd>
              </div>
            </dl>
            <Link href={`/contact?package=${p.slug}`} className="btn btn--primary btn--block">
              Request a proposal
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
