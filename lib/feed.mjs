import { XMLParser, XMLValidator } from 'fast-xml-parser';
import sanitizeHtml from 'sanitize-html';
export const FEED_URL = 'https://jeffbrines.substack.com/feed';
export function cleanHtml(html) {
 return sanitizeHtml(html, {
  allowedTags: [...sanitizeHtml.defaults.allowedTags,'img','figure','figcaption','iframe','video','source','audio','details','summary'],
  allowedAttributes: {'*':['id'],a:['href','title','rel'],img:['src','alt','width','height','loading'],iframe:['src','title','allowfullscreen','loading'],video:['src','controls','poster'],audio:['src','controls'],source:['src','type'],td:['colspan','rowspan'],th:['colspan','rowspan']},
  allowedIframeHostnames:['www.youtube.com','www.youtube-nocookie.com','player.vimeo.com','open.spotify.com'],
  allowedSchemes:['https','http','mailto'],allowProtocolRelative:false,
  transformTags: {a: (tag,attrs)=>({tagName:tag,attribs:{...attrs,rel:'noopener noreferrer'}}),img:(tag,attrs)=>({tagName:tag,attribs:{...attrs,loading:'lazy'}})},
 });
}
export function plain(html) {return sanitizeHtml(html,{allowedTags:[],allowedAttributes:{}}).replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();}
export function normalizedTitle(title){ return plain(title).toLowerCase().replace(/[^a-z0-9]/g,''); }
export function parseFeed(xml) {
 if(XMLValidator.validate(xml)!==true) throw new Error('Substack returned invalid XML; saved content is unchanged.');
 const document=new XMLParser({ignoreAttributes:false,processEntities:true}).parse(xml);
 const channel=document?.rss?.channel;
 if(!channel || !String(channel.link).startsWith('https://jeffbrines.substack.com')) throw new Error('Unexpected feed publisher.');
 const items=Array.isArray(channel.item)?channel.item:[channel.item].filter(Boolean);
 if(!items.length) throw new Error('Substack returned an empty feed; saved content is unchanged.');
 return items.map(item=> {
  const link=String(item.link||''); const url=new URL(link);
  if(url.hostname!=='jeffbrines.substack.com'||!url.pathname.startsWith('/p/'))throw new Error('Unexpected post URL.');
  const raw=String(item['content:encoded']||'');
  const date=new Date(item.pubDate);if(!Number.isFinite(date.valueOf()))throw new Error('Invalid publication date.');
  const html=cleanHtml(raw);
  return {id:'substack-'+url.pathname.split('/').pop(),title:plain(String(item.title)),slug:url.pathname.split('/').pop(),path:'/writing/'+url.pathname.split('/').pop()+'/',date:date.toISOString(),excerpt:plain(String(item.description||html)).slice(0,260),html,categories:['Outdoor industry'],image:html.match(/<img[^>]+src="([^"]+)"/)?.[1]||null,source:'substack',sourceUrl:link,guid:typeof item.guid==='object'?item.guid['#text']:String(item.guid||link),raw,preview:/class=["'][^"']*(?:paywall|paywall-jump)/i.test(raw)||plain(raw).length<200};
 });
}
export function mergePosts(archive, incoming) {
 const result=new Map(archive.map(p=>[p.path,p]));
 for(const post of incoming){
  const old=[...result.values()].find(p=>p.sourceUrl===post.sourceUrl||normalizedTitle(p.title)===normalizedTitle(post.title));
  const path=old?.path||post.path;
  result.set(path,{...post,path,date:old?.date||post.date});
 }
 return [...result.values()].sort((a,b)=>b.date.localeCompare(a.date));
}
export function mediaAllowed(value) {
 try {const u=new URL(value);return u.protocol==='https:'&&['substackcdn.com','substack-post-media.s3.amazonaws.com','substack-video.s3.amazonaws.com','images.unsplash.com'].includes(u.hostname);}catch{return false;}
}
