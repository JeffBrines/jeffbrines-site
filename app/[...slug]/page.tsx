import {jsonLd,markdownUrl,personId} from '../../lib/agent-content.mjs';
import {notFound,permanentRedirect} from 'next/navigation';
import {getPost,getPosts,oldPages,summarize,dateLabel,siteUrl} from '../../lib/content';
import {ReadingProgress,ShareButton} from '../ui';
const aliases:Record<string,string>={'/what-i-do-2/':'/about/','/projects-apps/':'/projects/','/blog/':'/writing/','/blog-2/':'/writing/'};
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const post=await getPost('/'+slug.join('/')+'/');if(!post)return {title:'Page'};return {title:post.title,description:summarize(post).excerpt,alternates:{canonical:siteUrl+post.path,types:{'text/markdown':markdownUrl(post.path)}},openGraph:{type:'article',title:post.title,description:summarize(post).excerpt,publishedTime:post.date,images:post.image?[post.image]:[]}};}
export default async function Article({params}:{params:Promise<{slug:string[]}>}){
 const {slug}=await params;const path='/'+slug.join('/')+'/';if(aliases[path])permanentRedirect(aliases[path]);const post=await getPost(path);
 if(!post){const page=oldPages.find(p=>p.path===path);if(!page)notFound();return <main id="main" className="section-shell"><div className="page-intro"><span className="eyebrow">FROM THE ARCHIVE</span><h1>{page.title}</h1></div><div className="prose standalone-prose" dangerouslySetInnerHTML={{__html:page.html}}/></main>;}
 const info=summarize(post);const related=(await getPosts()).filter(p=>p.path!==post.path).slice(0,3);
 const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,description:info.excerpt,inLanguage:'en',url:siteUrl+post.path,datePublished:post.date,dateModified:post.modified||post.date,author:{'@type':'Person','@id':personId,name:'Jeff Brines',url:siteUrl+'/about/'},mainEntityOfPage:siteUrl+post.path,image:post.image?.startsWith('/')?siteUrl+post.image:post.image};
 return <main id="main"><ReadingProgress/><article><header className="article-header section-shell"><a className="back-link mono" href="/writing/">← ALL WRITING</a><div className="eyebrow">{info.topic}</div><h1>{post.title}</h1><div className="article-byline"><span className="author-mark">JB</span><div><strong>Jeff Brines</strong><span>{dateLabel(post.date)} <b>·</b> {info.minutes} min read</span></div><ShareButton/></div></header><div className="prose article-body" dangerouslySetInnerHTML={{__html:post.html}}/><footer className="article-end"><span className="end-mark">✳</span><p>Thanks for reading.</p>{post.source==='substack'&&<p className="source-note">Also published on <a href={post.sourceUrl}>Substack ↗</a></p>}{post.source==='manual'?<><p className="source-note">Published directly on jeffbrines.com.</p><a className="button" href="/feed.xml">Follow this site via RSS ↗</a></>:<a className="button" href="https://jeffbrines.substack.com/subscribe">Subscribe on Substack ↗</a>}</footer></article><section className="section-shell more-writing"><div className="section-heading"><h2>More articles</h2><a href="/writing/">All writing ↗</a></div>{related.map(p=><a className="related-row" href={p.path} key={p.path}><h3>{p.title}</h3><span>↗</span></a>)}</section><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(schema)}}/></main>;
}

export const dynamicParams=false;
export async function generateStaticParams(){
 const reserved=new Set(['/','/about/','/contact/','/projects/','/writing/','/photography/']);
 const paths=new Set([...(await getPosts()).map(p=>p.path),...oldPages.map(p=>p.path)]);
 return [...paths].filter(path=>!reserved.has(path)&&!aliases[path]).map(path=>({slug:path.split('/').filter(Boolean).map(decodeURIComponent)}));
}
