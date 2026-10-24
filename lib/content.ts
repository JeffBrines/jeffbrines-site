import wordpress from '../content/wordpress.json';
import substack from '../content/substack.json';
import manual from '../content/manual.json';
import { mergePosts, plain } from './feed.mjs';
import type { Post, PostSummary } from './content-types';
export const siteUrl='https://jeffbrines.com';
export const baseline=mergePosts(mergePosts(wordpress.posts,substack.posts),manual.posts) as Post[];
export const oldPages=wordpress.pages as Post[];
export function topic(p:Post){const text=(p.title+' '+p.categories.join(' ')).toLowerCase();if(/outdoor|fox|ski|bike|cycling|vail|dji|gopro|peptide|protect our winters|greedheads|moatless|powder|winter|industry|\byt\b|powersport|ktm|revel|gasgas|polaris|husqvarna|stumpjumper|transition|chain mag/.test(text))return 'Outdoor industry';if(/\bai\b|openfpa|software|model|gmail|videodog|coding|computer|app|tech|replit|wordpress|colorbug|hitch|sonicai|windows/.test(text))return 'Technology';return 'Business & essays';}
export function summarize(p:Post):PostSummary {const {html,...rest}=p;return {...rest,excerpt:plain(p.excerpt||html).slice(0,220),minutes:Math.max(1,Math.ceil(plain(html).split(/\s+/).length/230)),topic:topic(p)};}
export async function getPosts():Promise<Post[]> {return baseline;}
export function normalizePath(path:string){try{return decodeURI(path).replace(/\/$/,'');}catch{return path.replace(/\/$/,'');}}
export async function getPost(path:string){return (await getPosts()).find(p=>normalizePath(p.path)===normalizePath(path));}
export function dateLabel(date:string){return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date));}
