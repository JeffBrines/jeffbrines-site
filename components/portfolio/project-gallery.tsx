import {projects} from '../../lib/projects';
import {ProjectPreview} from './project-preview';

export function ProjectGallery(){
 return <div className="work-showcase">
  <article className="featured-project">
   <div className="feature-copy"><span className="eyebrow">01 / FINANCIAL SOFTWARE &amp; AI</span><h3>Piper</h3><p className="feature-summary">The financial model.<br/>The software to use it.</p><p>I built Piper to connect operating assumptions to profit, cash, and debt. It brings financial statements, forecasts, scenarios, and AI assistance into one application.</p><dl className="project-facts"><div><dt>My work</dt><dd>Financial modeling, product, and software development</dd></div><div><dt>What it does</dt><dd>Test scenarios, work backward from targets, and see the effect on cash and debt service.</dd></div></dl><a className="project-link" href="/contact/">Discuss a similar project <span aria-hidden="true">↗</span></a></div>
   <ProjectPreview name="Piper" screens={[{label:'Overview',src:'/media/projects/piper/overview.jpg',alt:'Piper financial dashboard with revenue, income, cash, and debt coverage charts for a fictional company.'},{label:'P&L',src:'/media/projects/piper/pnl.jpg',alt:'Piper monthly profit and loss statement using entirely fictional demo figures.'}]} caption="Actual interface. Fictional company and generated demo figures; no client data shown."/>
  </article>
  <article className="featured-project feature-reversed">
   <div className="feature-copy"><span className="eyebrow">02 / BUSINESS SOFTWARE · BETA</span><h3>Jambr</h3><p className="feature-summary">The business of building,<br/>in one place.</p><p>Bids, budgets, schedules, and documents belong together. I built Jambr to give general contractors one system for running the job and keeping track of the money.</p><dl className="project-facts"><div><dt>My work</dt><dd>Product, software, and AI integration</dd></div><div><dt>In use</dt><dd>In beta; the operational backbone for several construction firms.</dd></div></dl><a className="project-link" href="https://www.jambr.co/" target="_blank" rel="noreferrer">Explore Jambr <span aria-hidden="true">↗</span></a></div>
   <ProjectPreview name="Jambr" screens={[{label:'Overview',src:'/media/projects/jambr/overview.webp',alt:'Jambr project overview with budget, morning brief, pending work, and schedule.'},{label:'Budget',src:'/media/projects/jambr/budget.webp',alt:'Jambr budget organized by construction phase, with estimate, forecast, billed amounts, and job status.'}]} caption="A real build in Victor, Idaho. Public product screenshots; financial figures are scaled."/>
  </article>
  <div className="supporting-work">
   <div className="technical-intro"><span className="eyebrow">MORE BUSINESS SOFTWARE</span><h3>Built around the work.</h3></div>
   <div className="technical-projects">
    <article className="technical-project"><div><h4>Bedrock</h4></div><p>Operations software for a fabrication business. Customer intake, estimating, jobs, tasks, and scheduling in one workflow.</p><span className="project-context">Business operations</span></article>
    <article className="technical-project"><div><h4>BlueTop</h4></div><p>Civil estimating built around labor, equipment, crew costs, and bid items. Source documents, estimates, and proposals stay together.</p><span className="project-context">Estimating &amp; cost modeling</span></article>
   </div>
  </div>
  <div className="technical-work"><div className="technical-intro"><span className="eyebrow">FINANCE & APPLIED AI</span><h3>Under the hood.</h3><p>Tools for financial work and measuring what AI actually does.</p></div><div className="technical-projects">{projects.filter(p=>p.name==='openfpa'||p.name==='benchrail').map(project=><a className="technical-project" href={project.url} target="_blank" rel="noreferrer" key={project.name}><div><h4>{project.name}</h4><span aria-hidden="true">↗</span></div><p>{project.description}</p><span className="project-source">View on GitHub</span></a>)}</div></div>
  <article className="experiment-project"><div><span className="eyebrow">EXPERIMENTS / JIT SOFTWARE</span><h3>Atlas</h3></div><div><p>A trip journal for my family: native iOS in Swift, a web app, and an MCP server. Conceived the day before departure, with a working version by the airport. A small example of what becomes worth building when software takes hours instead of months.</p><div className="project-actions"><a className="project-link" href="/writing/jit-software-atlas/">Read the build story <span aria-hidden="true">↗</span></a><a className="project-link secondary" href="https://atlas.jeffbrines.com" target="_blank" rel="noreferrer">Open Atlas <span aria-hidden="true">↗</span></a></div></div></article>
 </div>;
}
