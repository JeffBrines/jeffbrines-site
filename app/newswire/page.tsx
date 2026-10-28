import { getNewswirePosts, summarizeNewswire, shortNewswireDate } from '../../lib/newswire';
import type { NewswireSummary } from '../../lib/newswire';
import { newswireDescription, newswirePurpose } from '../../lib/newswire-about';

export const metadata = {
  title: 'The Jeff Brines Outdoor Pulse Newswire',
  description: newswireDescription,
  alternates: { canonical: 'https://jeffbrines.com/newswire/',types:{'text/markdown':'https://jeffbrines.com/newswire/index.md'} },
  openGraph: {
    title: 'The Jeff Brines Outdoor Pulse Newswire',
    description: newswireDescription,
  },
};

function TypeBadge({ type }: { type: 'daily' | 'weekly' }) {
  return (
    <span className={`newswire-badge newswire-badge-${type}`}>
      {type === 'weekly' ? 'Weekly Deep Dive' : 'Daily Brief'}
    </span>
  );
}

function PostRow({ post }: { post: NewswireSummary }) {
  return (
    <a className="newswire-row" href={post.path}>
      <div className="newswire-date mono">{shortNewswireDate(post.date)}</div>
      <div className="newswire-info">
        <div className="newswire-meta">
          <TypeBadge type={post.type} />
          <span className="newswire-read-time">{post.minutes} min read</span>
        </div>
        <h2>{post.title}</h2>
        <p>{post.summary}</p>
      </div>
      <span className="newswire-arrow">↗</span>
    </a>
  );
}

function EmptyState() {
  return (
    <div className="newswire-empty">
      <div className="newswire-empty-icon">📡</div>
      <h2>Coming Soon</h2>
      <p>
        The Outdoor Pulse Newswire launches soon with daily bike, ski/snow, and outdoor 
        industry news briefs — plus weekly deep dives on Mondays.
      </p>
      <p className="newswire-empty-sub">
        <a href="/newswire/feed.xml">Subscribe via RSS ↗</a> to be notified when we go live.
      </p>
    </div>
  );
}

export default async function NewswirePage() {
  const posts = (await getNewswirePosts()).map(summarizeNewswire);

  return (
    <main id="main">
      <section className="section-shell">
        <div className="page-intro newswire-intro">
          <span className="eyebrow">THE JEFF BRINES OUTDOOR PULSE</span>
          <h1>Newswire<span className="blue">.</span></h1>
          <p>
            Daily bike, ski/snow, and outdoor industry news briefs.<br />
            Weekly deep dives on Mondays.
          </p>
          <a className="newswire-rss-link mono" href="/newswire/feed.xml">
            RSS FEED ↗
          </a>
        </div>

        <section id="why" className="newswire-purpose" aria-labelledby="newswire-purpose-heading">
          <h2 id="newswire-purpose-heading">Why I publish this</h2>
          <div>{newswirePurpose.map(paragraph=><p key={paragraph}>{paragraph}</p>)}<p className="newswire-purpose-signature">— Jeff Brines</p></div>
        </section>

        {posts.length > 0 ? (
          <>
            <p className="archive-count mono">{posts.length} {posts.length === 1 ? 'POST' : 'POSTS'}</p>
            <div className="newswire-list">
              {posts.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </section>
    </main>
  );
}
