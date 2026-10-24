import {getPosts,summarize,dateLabel} from '../lib/content';
import {ProjectGallery} from '../components/portfolio/project-gallery';

export const metadata={alternates:{canonical:'https://jeffbrines.com/'}};
export default async function Home(){
 const posts=(await getPosts()).slice(0,3).map(summarize);
 return <main id="main" className="portfolio-home">
  <section className="portfolio-hero">
   <div><span className="eyebrow intro-eyebrow">FINANCE / PRODUCT / SOFTWARE</span><h1 className="hero-name">Jeff Brines<span aria-hidden="true">.</span></h1><p className="intro-location mono">TETON VALLEY, IDAHO</p></div>
   <div className="intro-copy"><p className="intro-description">I've been CFO and CPO at venture-backed companies, built software, and shipped machine learning systems into production.</p>
    <div className="intro-links"><a href="#work" className="primary-action">Selected work <span aria-hidden="true">↓</span></a><a href="/about/" className="text-action">Experience & résumé <span aria-hidden="true">↗</span></a></div>
   </div>
  </section>
  <section id="work" className="portfolio-work section-shell">
   <div className="portfolio-heading"><h2>Selected work</h2><p>Software, finance tools, and advisory work.</p></div><ProjectGallery/>
   <a className="wide-link" href="/projects/">All projects & experiments <span aria-hidden="true">↗</span></a>
  </section>
  <section className="portfolio-writing section-shell">
   <div className="portfolio-heading"><h2>Recent writing</h2><p>Finance, technology, and the outdoor industry.</p></div>
   <div className="editorial-list">{posts.map(post=><a key={post.path} href={post.path} className="editorial-row"><div className="editorial-copy"><span className="eyebrow">{post.topic} / {post.minutes} MIN READ</span><h3>{post.title}</h3><span className="mono">{dateLabel(post.date)}</span></div>{post.image&&<img src={post.image} alt="" loading="lazy"/>}<span className="editorial-arrow" aria-hidden="true">↗</span></a>)}</div>
   <a className="wide-link" href="/writing/">Browse all writing <span aria-hidden="true">↗</span></a>
  </section>
  <section className="portfolio-background section-shell"><div><span className="eyebrow">BACKGROUND</span><h2>I work on the business<br/>and the software.</h2></div><div><p>My experience spans finance, product management, and engineering. I started GuideRail with my dad to help small businesses improve their finance and operating systems.</p><p>I live in Teton Valley, Idaho. Outside work, I ski, ride bikes, and occasionally take a camera along.</p><div className="background-links"><a href="/about/">About & résumé ↗</a><a href="/photography/">Photography ↗</a></div></div></section>
  <Newsletter/>
 </main>;
}
export function Newsletter(){return <section className="newsletter"><div><span className="eyebrow">SUBSTACK</span><h2>New articles by email.</h2><p>I publish on Substack. The full articles are also available here.</p></div><a className="button light-button" href="https://jeffbrines.substack.com/subscribe" target="_blank" rel="noreferrer">Subscribe on Substack <span>↗</span></a></section>;}
