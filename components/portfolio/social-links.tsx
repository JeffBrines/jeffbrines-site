import {SocialIcon} from './social-icon';
const links=[
 {name:'GitHub',href:'https://github.com/JeffBrines',icon:'github',detail:'Code'},
 {name:'LinkedIn',href:'https://www.linkedin.com/in/jeff-brines1/',icon:'linkedin',detail:'Experience'},
 {name:'Substack',href:'https://jeffbrines.substack.com/',icon:'substack',detail:'Writing'},
 {name:'Instagram',href:'https://www.instagram.com/jeffbrines/',icon:'instagram',detail:'Photos'},
 {name:'YouTube',href:'https://www.youtube.com/@JeffreyJim09',icon:'youtube',detail:'Video'},
 {name:'Email',href:'mailto:jeff.brines@gmail.com',icon:'envelope',detail:'Contact'},
] as const;
export function SocialLinks({variant='rail'}:{variant?:'rail'|'footer'}){
 return <nav className={variant==='rail'?'social-rail':'footer-links'} aria-label={variant==='rail'?'Find Jeff online':'Social and contact links'}>{links.map(link=><a key={link.name} href={link.href} target={link.name==='Email'?undefined:'_blank'} rel={link.name==='Email'?undefined:'noreferrer'}><SocialIcon name={link.icon}/><span className="social-label">{link.name}{variant==='rail'&&<small>{link.detail}</small>}</span><span className="social-arrow" aria-hidden="true">↗</span></a>)}</nav>;
}
