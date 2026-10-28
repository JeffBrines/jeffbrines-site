export const dynamic = 'force-static';

import { getNewswirePosts } from '../../../lib/newswire';
import { siteUrl } from '../../../lib/content';
import { newswireDescription } from '../../../lib/newswire-about';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const posts = await getNewswirePosts();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Jeff Brines Outdoor Pulse Newswire</title>
    <link>${siteUrl}/newswire/</link>
    <description>${escape(newswireDescription)}</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/newswire/feed.xml" rel="self" type="application/rss+xml"/>
    ${posts
      .map(
        (p) => `<item>
      <title>${escape(p.title)}</title>
      <link>${siteUrl}${p.path}</link>
      <guid>${siteUrl}${p.path}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escape(p.summary)}</description>
      <content:encoded>${escape(p.html.replace(/(src|href)="\//g, '$1="' + siteUrl + '/'))}</content:encoded>
    </item>`
      )
      .join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
