'use client';

import {useState} from 'react';

type Screen={label:string;src:string;alt:string;caption?:string};
export function ProjectPreview({name,screens,caption}:{name:string;screens:Screen[];caption:string}){
 const [selected,setSelected]=useState(0);
 const screen=screens[selected];
 return <figure className="project-preview">
  <div className="preview-toolbar"><span>{name}</span><div className="preview-controls" role="group" aria-label={`${name} screenshots`}>{screens.map((item,index)=><button key={item.src} type="button" aria-pressed={selected===index} onClick={()=>setSelected(index)}>{item.label}</button>)}</div></div>
  <a className="preview-image" href={screen.src} target="_blank" rel="noreferrer" aria-label={`Open ${name} ${screen.label.toLowerCase()} screenshot at full size`}><img key={screen.src} src={screen.src} alt={screen.alt} width="1600" height="1000" loading="lazy"/><span className="preview-expand" aria-hidden="true">View full size ↗</span></a>
  <figcaption>{screen.caption||caption}</figcaption>
 </figure>;
}
