import TurndownService from 'turndown';
import sanitizeHtml from 'sanitize-html';

export const origin = 'https://jeffbrines.com';
export const personId = origin + '/#person';
export const newswireId = origin + '/newswire/#publisher';
export const markdownUrl = path => origin + '/text' + path;
export const jsonLd = value => JSON.stringify(value).replace(/</g, '\\u003c');
export const markdownLabel = value => value.replace(/[\\[\]]/g, '\\$&').replace(/[\r\n]+/g, ' ');

// Only render approved public content passed by the content loaders. Never fetch URLs.
export function articleMarkdown(post, {newswire = false} = {}) {
 const canonical = origin + post.path;
 const converter = new TurndownService({headingStyle:'atx',codeBlockStyle:'fenced',bulletListMarker:'-'});
 // Preserve row/column relationships, including tables with spans, as readable HTML.
 converter.keep(['table']);
 const absolute = value => {
  try {const url = new URL(value, canonical);return ['http:','https:','mailto:'].includes(url.protocol) ? url.href : '';}
  catch {return '';}
 };
 const html = sanitizeHtml(post.html, {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
  allowedAttributes: {a:['href','title'],img:['src','alt','title'],td:['colspan','rowspan'],th:['colspan','rowspan','scope']},
  transformTags: {
   a: (tag, attrs) => ({tagName:tag,attribs:{...attrs,href:absolute(attrs.href||'')}}),
   img: (tag, attrs) => ({tagName:tag,attribs:{...attrs,src:absolute(attrs.src||'')}}),
  },
 });
 const source = newswire ? 'Outdoor Pulse Newswire' : post.source === 'substack' ? 'Also published on Substack' : post.source === 'manual' ? 'Published directly on jeffbrines.com' : 'WordPress archive';
 return `# ${markdownLabel(post.title)}\n\nCanonical URL: ${canonical}\nAuthor: ${newswire ? 'Outdoor Pulse' : 'Jeff Brines'}\nPublished: ${post.date}\n${post.modified ? `Modified: ${post.modified}\n` : ''}Source: ${source}\n${!newswire && post.sourceUrl ? `Original source URL: ${post.sourceUrl}\n` : ''}\n${converter.turndown(html)}\n`;
}

export function markdownResponse(body, canonical) {
 return new Response(body, {headers:{
  'Content-Type':'text/markdown; charset=utf-8',
  'Link':`<${canonical}>; rel="canonical", <${origin}/llms.txt>; rel="describedby"`,
  'X-Content-Type-Options':'nosniff',
 }});
}
