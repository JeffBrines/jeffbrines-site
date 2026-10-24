import {projects} from '../../lib/projects';

export function ProjectGallery(){
 return <div className="project-gallery">{projects.map(project=><a className="project-entry" href={project.url} target="_blank" rel="noreferrer" key={project.name}>
  <div className="project-entry-title"><h3>{project.name}</h3><span className="project-open" aria-hidden="true">↗</span></div>
  <span className="eyebrow">{project.type}</span><p>{project.description}</p>
 </a>)}</div>;
}
