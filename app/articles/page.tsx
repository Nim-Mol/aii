import Link from "next/link";
import { ArticleCard } from "@/components/Cards";
import { listArticles } from "@/lib/content";
import { TOPICS } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Articles" };

export default async function Articles({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic: t } = await searchParams;
  const topic = t && t in TOPICS ? t : undefined;
  const articles = await listArticles(topic);
  return (
    <div className="page">
      <div className="wrap page__head">
        <p className="kicker">Articles</p>
        <h1>Practical guidance, in plain language</h1>
        <p className="lede">Free articles for support teams, families and people with a physical or intellectual disability. Ask us for any article in Easy Read, large print or audio.</p>
      </div>
      <div className="wrap">
        <nav className="chips" aria-label="Filter by topic">
          <Link href="/articles" className="chip" aria-current={!topic ? "page" : undefined}>
            All topics
          </Link>
          {Object.entries(TOPICS).map(([id, label]) => (
            <Link key={id} href={`/articles?topic=${id}`} className="chip" aria-current={topic === id ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <p className="muted" role="status">
          {articles.length} {articles.length === 1 ? "article" : "articles"}
        </p>
        <div className="grid grid--3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </div>
    </div>
  );
}
