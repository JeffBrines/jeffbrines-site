import {jsonLd,markdownUrl,newswireId} from '../../../lib/agent-content.mjs';
import { notFound } from 'next/navigation';
import { getNewswirePosts, getNewswirePost, summarizeNewswire, formatNewswireDate } from '../../../lib/newswire';
import { siteUrl } from '../../../lib/content';
import { ReadingProgress, ShareButton } from '../../ui';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getNewswirePost(slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: siteUrl + post.path, types:{'text/markdown':markdownUrl(post.path)} },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
    },
  };
}

export default async function NewswirePostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getNewswirePost(slug);

  if (!post) {
    notFound();
  }

  const info = summarizeNewswire(post);
  const allPosts = await getNewswirePosts();
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.summary,
    inLanguage: 'en',
    url: siteUrl + post.path,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      '@id': newswireId,
      name: 'Outdoor Pulse',
      url: siteUrl + '/newswire/',
    },
    mainEntityOfPage: siteUrl + post.path,
    publisher: {
      '@type': 'Organization',
      '@id': newswireId,
      name: 'Outdoor Pulse',
    },
  };

  return (
    <main id="main">
      <ReadingProgress />
      <article>
        <header className="article-header section-shell">
          <a className="back-link mono" href="/newswire/">← ALL NEWSWIRE</a>
          <div className="newswire-header-meta">
            <span className={`newswire-badge newswire-badge-${post.type}`}>
              {post.type === 'weekly' ? 'Weekly Deep Dive' : 'Daily Brief'}
            </span>
          </div>
          <h1>{post.title}</h1>
          <div className="article-byline">
            <span className="newswire-mark">OP</span>
            <div>
              <strong>Outdoor Pulse</strong>
              <span>{formatNewswireDate(post.date)} <b>·</b> {info.minutes} min read</span>
            </div>
            <ShareButton />
          </div>
        </header>
        <div className="prose article-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        <footer className="article-end">
          <span className="end-mark">✳</span>
          <p>Thanks for reading the Outdoor Pulse.</p>
          <a className="button" href="/newswire/feed.xml">Subscribe via RSS ↗</a>
        </footer>
      </article>

      {related.length > 0 && (
        <section className="section-shell more-writing">
          <div className="section-heading">
            <h2>More from the Newswire</h2>
            <a href="/newswire/">All posts ↗</a>
          </div>
          {related.map((p) => (
            <a className="related-row" href={p.path} key={p.slug}>
              <h3>{p.title}</h3>
              <span>↗</span>
            </a>
          ))}
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
    </main>
  );
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getNewswirePosts();
  return posts.map((post) => ({ slug: post.slug }));
}
