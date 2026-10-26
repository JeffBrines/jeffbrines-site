import {getPosts,summarize,dateLabel} from '../lib/content';
import {ProjectGallery} from '../components/portfolio/project-gallery';

export const metadata={alternates:{canonical:'https://jeffbrines.com/'}};
export default async function Home(){
 const posts=(await getPosts()).slice(0,3).map(summarize);
 return <main id="main" className="portfolio-home">
  <section className="portfolio-hero">
   <div className="hero-heading"><span className="eyebrow intro-eyebrow">JEFF BRINES / SOFTWARE & APPLIED AI</span><h1>I build software<br/>that makes businesses<br/><em>work better.</em></h1></div>
   <div className="intro-copy"><p className="intro-description">Business judgment.<br/>Direct implementation.</p><p className="intro-detail">Through <a href="https://guiderail.io">GuideRail</a>, I build custom software and AI systems around how a company actually works—often replacing expensive SaaS tools and spreadsheet sprawl.</p><div className="intro-links"><a href="#work" className="primary-action">See the work <span aria-hidden="true">↓</span></a><a href="/contact/" className="text-action">Get in touch <span aria-hidden="true">↗</span></a></div></div>
   <div className="experience-strip" aria-label="Selected experience"><div><strong>20+ products</strong><span>Shipped across software, AI, and hardware</span></div><div><strong>CFO & CPO</strong><span>At venture-backed companies</span></div><div><strong>11 years at FactSet</strong><a href="/about/">Experience & résumé <span aria-hidden="true">↗</span></a></div></div>
  </section>
  <section id="work" className="portfolio-work section-shell">
   <div className="portfolio-heading"><h2>Selected work</h2><p>Business software, applied AI, and personal projects.</p></div><ProjectGallery/><p className="advisory-note">For work with your company, <a href="https://guiderail.io">GuideRail ↗</a> brings together finance, operations, and custom software.</p>
   <a className="wide-link" href="/projects/">All projects & experiments <span aria-hidden="true">↗</span></a>
  </section>
  <section className="portfolio-writing section-shell">
   <div className="portfolio-heading"><h2>Recent writing</h2><p>Finance, technology, and the outdoor industry.</p></div>
   <div className="editorial-list">{posts.map(post=><a key={post.path} href={post.path} className="editorial-row"><div className="editorial-copy"><span className="eyebrow">{post.topic} / {post.minutes} MIN READ</span><h3>{post.title}</h3><span className="mono">{dateLabel(post.date)}</span></div>{post.image&&<img src={post.image} alt="" loading="lazy"/>}<span className="editorial-arrow" aria-hidden="true">↗</span></a>)}</div>
   <a className="wide-link" href="/writing/">Browse all writing <span aria-hidden="true">↗</span></a>
  </section>
  <section className="portfolio-background section-shell"><div><span className="eyebrow">BACKGROUND</span><h2>I work on the business<br/>and the software.</h2></div><div><p>I've served as CFO and CPO at venture-backed companies, spent 11 years building financial-data products at FactSet, and shipped machine learning systems into production. That experience informs both what I build and whether it makes business sense.</p><p>I live in Teton Valley, Idaho. Outside work, I ski, ride bikes, and occasionally take a camera along.</p><div className="background-links"><a href="/about/">About & résumé ↗</a><a href="/photography/">Photography ↗</a></div></div></section>
  <section className="portfolio-contact section-shell"><h2>Have a project or role in mind?</h2><a href="mailto:jeff.brines@gmail.com">jeff.brines@gmail.com <span aria-hidden="true">↗</span></a></section>
  <Newsletter/>
 </main>;
}
export function Newsletter(){return <section className="newsletter"><div><span className="eyebrow">SUBSTACK</span><h2>New articles by email.</h2><p>I publish on Substack. The full articles are also available here.</p></div><a className="button light-button" href="https://jeffbrines.substack.com/subscribe" target="_blank" rel="noreferrer">Subscribe on Substack <span>↗</span></a></section>;}
