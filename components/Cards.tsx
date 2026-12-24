import Link from "next/link";
import { AUDIENCES, TOPICS, formatDate, formatPrice, type Article, type Package } from "@/lib/types";

export function PackageCard({ p }: { p: Package }) {
  return (
    <article className="pcard" data-audience={p.audience}>
      <p className="pcard__aud">{AUDIENCES[p.audience].label}</p>
      <h3 className="pcard__title">
        <Link href={`/services/${p.slug}`} className="stretched">
          {p.name}
        </Link>
      </h3>
      <p>{p.summary}</p>
      <dl className="facts">
        <div>
          <dt>Format</dt>
          <dd>{p.formats.join(", ")}</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>{p.duration}</dd>
        </div>
      </dl>
      <p className="pcard__price">
        {p.price_cents ? (
          <>
            <strong>From {formatPrice(p.price_cents)}</strong> {p.price_note}
          </>
        ) : (
          <strong>{p.price_note}</strong>
        )}
      </p>
      <span className="pcard__more" aria-hidden>
        View details →
      </span>
    </article>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <article className="acard" data-topic={a.topic}>
      <p className="acard__meta">
        <span className="tag">{TOPICS[a.topic] ?? a.topic}</span> {a.read_minutes} min read
      </p>
      <h3 className="acard__title">
        <Link href={`/articles/${a.slug}`} className="stretched">
          {a.title}
        </Link>
      </h3>
      <p>{a.summary}</p>
      <p className="acard__date">{formatDate(a.published_at)}</p>
    </article>
  );
}
