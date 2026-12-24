import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle } from "@/lib/content";
import { TOPICS, formatDate } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  return { title: a?.title ?? "Article", description: a?.summary };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  return (
    <article className="page">
      <div className="wrap wrap--text">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/articles">Articles</Link> <span aria-hidden>/</span>{" "}
          <Link href={`/articles?topic=${a.topic}`}>{TOPICS[a.topic] ?? a.topic}</Link>
        </nav>
        <h1>{a.title}</h1>
        <p className="lede">{a.summary}</p>
        <p className="muted">
          {formatDate(a.published_at)} · {a.read_minutes} min read
        </p>
        <div className="prose">
          {a.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <aside className="note">
          <h2 className="h3">Need this in another format?</h2>
          <p>
            We can send this article in Easy Read, large print or audio. <Link href="/contact">Contact us</Link>.
          </p>
        </aside>
      </div>
    </article>
  );
}
