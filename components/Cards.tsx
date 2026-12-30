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

const COURSE_ICONS: Record<string, string> = {
  "body-and-me": "M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6z M6 21v-4a6 6 0 0 1 12 0v4",
  "adaptive-toy-training": "M8 3h8v6l-2 2v10h-4V11L8 9z M8 6h8",
  "relationships-and-consent": "M8 20s-6-4-6-9a4 4 0 0 1 6-3 4 4 0 0 1 6 3c0 5-6 9-6 9z M16 4l2 2 4-4",
  "personal-training": "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8z M4 21a8 8 0 0 1 16 0",
};

/** Homepage course card: icon, title, summary, key facts, price, one clear action. */
export function CourseCard({ p, index }: { p: Package; index: number }) {
  return (
    <article className="ccard">
      <div className="ccard__top">
        <span className="ccard__icon" aria-hidden>
          <svg viewBox="0 0 24 24" width="26" height="26">
            <path d={COURSE_ICONS[p.slug] ?? COURSE_ICONS["body-and-me"]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="ccard__num" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="ccard__title">
        <Link href={`/services/${p.slug}`} className="stretched">
          {p.name}
        </Link>
      </h3>
      <p className="ccard__summary">{p.summary}</p>
      <ul className="ccard__meta">
        <li>{p.sessions > 1 ? `${p.sessions} sessions` : "Per session"}</li>
        <li>{p.formats.join(" · ")}</li>
      </ul>
      <div className="ccard__foot">
        <span className="ccard__price">{p.price_cents ? `From ${formatPrice(p.price_cents)}` : p.price_note}</span>
        <span className="ccard__go" aria-hidden>
          View course →
        </span>
      </div>
    </article>
  );
}
