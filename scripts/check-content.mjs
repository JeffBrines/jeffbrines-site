import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {mergePosts} from '../lib/feed.mjs';
const wp=JSON.parse(readFileSync('content/wordpress.json','utf8'));const sub=JSON.parse(readFileSync('content/substack.json','utf8'));const manual=JSON.parse(readFileSync('content/manual.json','utf8'));const posts=mergePosts(mergePosts(wp.posts,sub.posts),manual.posts);const errors=[];
for(const p of [...posts,...wp.pages]){
 if(!p.title && !['/blog/'].includes(p.path))errors.push(`Missing title ${p.path}`);
 if(!p.path.startsWith('/')||p.path.includes('..'))errors.push(`Unsafe route ${p.path}`);
 if(/<script|\sonerror=|\sonload=|javascript:/i.test(p.html))errors.push(`Unsafe HTML ${p.path}`);
 for(const match of p.html.matchAll(/(?:src|href)="(\/media\/[^"?#]+)(?:[^\"]*)"/g))if(!existsSync('public'+decodeURI(match[1])))errors.push(`Missing media ${p.path}: ${match[1]}`);
 if(p.image&&!existsSync('public'+p.image))errors.push(`Missing lead image ${p.path}`);
}
for(const p of wp.posts)if(!posts.some(q=>q.path===p.path))errors.push(`Lost WordPress route ${p.path}`);
if(new Set(posts.map(p=>p.path)).size!==posts.length)errors.push('Duplicate article paths');

const NEWSWIRE_DIR='content/newswire';
const NEWSWIRE_PATTERN=/^(\d{4}-\d{2}-\d{2})-(daily|weekly)\.md$/;
let newswireCount=0;
let newswireWarnings=[];
if(existsSync(NEWSWIRE_DIR)){
 const files=readdirSync(NEWSWIRE_DIR).filter(f=>f.endsWith('.md')&&f!=='README.md');
 for(const filename of files){
  const filenameMatch=filename.match(NEWSWIRE_PATTERN);
  if(!filenameMatch){errors.push(`Newswire: Invalid filename "${filename}" (must match YYYY-MM-DD-(daily|weekly).md)`);continue;}
  const content=readFileSync(join(NEWSWIRE_DIR,filename),'utf8');
  const fmMatch=content.match(/^---\n([\s\S]*?)\n---\n/);
  if(!fmMatch){errors.push(`Newswire: Missing frontmatter in ${filename}`);continue;}
  const fm=fmMatch[1];
  const getField=(name)=>{const m=fm.match(new RegExp(`^${name}:\\s*["']?([^"'\\n]+)["']?`,'m'));return m?m[1].trim():null;};
  const title=getField('title'),date=getField('date'),type=getField('type');
  if(!title)errors.push(`Newswire: Missing title in ${filename}`);
  if(!date)errors.push(`Newswire: Missing date in ${filename}`);
  else if(!/^\d{4}-\d{2}-\d{2}$/.test(date))errors.push(`Newswire: Invalid date format in ${filename} (must be YYYY-MM-DD)`);
  if(!type)errors.push(`Newswire: Missing type in ${filename}`);
  else if(type!=='daily'&&type!=='weekly')errors.push(`Newswire: Invalid type "${type}" in ${filename} (must be daily or weekly)`);
  if(/<script|\sonerror=|\sonload=|javascript:/i.test(content))errors.push(`Newswire: Unsafe HTML in ${filename}`);
  newswireCount++;
 }
}

if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Verified ${posts.length} unique articles, all ${wp.posts.length} WordPress routes, and referenced local assets. No unsafe article HTML.`);
if(newswireCount>0)console.log(`Verified ${newswireCount} newswire post${newswireCount===1?'':'s'}.`);
else console.log(`Newswire: No posts yet (empty state will be shown).`);
