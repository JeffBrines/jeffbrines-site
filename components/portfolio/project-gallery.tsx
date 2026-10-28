import {projects,serviceApproach} from '../../lib/projects';
import {ProjectPreview} from './project-preview';

export function ProjectGallery(){
 const project=(name:string)=>projects.find(p=>p.name===name)!;
 return <div className="work-showcase">
  <section className="supporting-work" aria-labelledby="approach-heading"><div className="technical-intro"><span className="eyebrow">HOW I WORK</span><h3 id="approach-heading">{serviceApproach.title}</h3></div><div className="approach-copy"><p>{serviceApproach.description}</p><p>{serviceApproach.foundation}</p></div></section>
  <article id="jambr" className="featured-project">
   <div className="feature-copy"><span className="eyebrow">01 / BUSINESS OPERATIONS &amp; AI</span><h3>Jambr</h3><p className="feature-summary">Connected operations<br/>for the trades.</p><p>{project('Jambr').description}</p><p>{project('Jambr').approach}</p><dl className="project-facts"><div><dt>My work</dt><dd>Product, engineering, financial workflows, and AI integration</dd></div><div><dt>In use</dt><dd>{project('Jambr').details}</dd></div></dl><a className="project-link" href="https://www.jambr.co/" target="_blank" rel="noreferrer">Explore Jambr <span aria-hidden="true">↗</span></a></div>
   <ProjectPreview name="Jambr" screens={[{label:'Jobs',src:'/media/projects/jambr/jobs-oct-2026.png',alt:'Jambr jobs list connecting construction phases, tasks, contractors, dates, budgets, and payments on the Henley build.',caption:'My own build in Victor, Idaho. Public Jambr jobs screenshot · October 2026.'},{label:'AI',src:'/media/projects/jambr/ai-sept-2026.webp',alt:'Jambr AI summarizing build progress, open costs, and upcoming work from the Henley project records.',caption:'Earlier public Jambr AI example. Dollar figures scaled for privacy.'}]} caption={project('Jambr').note!}/>
  </article>
  <article id="piper" className="featured-project feature-reversed">
   <div className="feature-copy"><span className="eyebrow">02 / FINANCIAL SOFTWARE &amp; AI</span><h3>Piper</h3><p className="feature-summary">The financial model.<br/>The software to use it.</p><p>{project('Piper').description}</p><p>{project('Piper').approach}</p><dl className="project-facts"><div><dt>My work</dt><dd>Financial modeling, product, and software development</dd></div><div><dt>What it does</dt><dd>{project('Piper').details}</dd></div></dl><a className="project-link" href="/contact/">Discuss your business <span aria-hidden="true">↗</span></a></div>
   <ProjectPreview name="Piper" screens={[{label:'Overview',src:'/media/projects/piper/overview.jpg',alt:'Piper financial dashboard with revenue, income, cash, and debt coverage charts for a fictional company.'},{label:'P&L',src:'/media/projects/piper/pnl.jpg',alt:'Piper monthly profit and loss statement using entirely fictional demo figures.'}]} caption={project('Piper').note!}/>
  </article>
  <div className="supporting-work">
   <div className="technical-intro"><span className="eyebrow">MORE BUSINESS SOFTWARE</span><h3>Built around the work.</h3></div>
   <div className="technical-projects">
    <article id="bedrock" className="technical-project"><div><h4>Bedrock</h4></div><p>{project('Bedrock').description}</p><span className="project-context">Business operations</span></article>
    <article id="bluetop" className="technical-project"><div><h4>BlueTop</h4></div><p>{project('BlueTop').description}</p><span className="project-context">Estimating &amp; cost modeling</span></article>
   </div>
  </div>
  <div className="technical-work"><div className="technical-intro"><span className="eyebrow">FINANCE & APPLIED AI</span><h3>Under the hood.</h3><p>Tools for financial work and measuring what AI actually does.</p></div><div className="technical-projects">{projects.filter(p=>p.name==='openfpa'||p.name==='benchrail').map(project=><a className="technical-project" href={project.url} target="_blank" rel="noreferrer" key={project.name}><div><h4>{project.name}</h4><span aria-hidden="true">↗</span></div><p>{project.description}</p><span className="project-source">View on GitHub</span></a>)}</div></div>
  <article id="atlas" className="experiment-project"><div><span className="eyebrow">EXPERIMENTS / JIT SOFTWARE</span><h3>Atlas</h3></div><div><p>{project('Atlas').description}</p><div className="project-actions"><a className="project-link" href="/writing/jit-software-atlas/">Read the build story <span aria-hidden="true">↗</span></a><a className="project-link secondary" href="https://atlas.jeffbrines.com" target="_blank" rel="noreferrer">Open Atlas <span aria-hidden="true">↗</span></a></div></div></article>
 </div>;
}
