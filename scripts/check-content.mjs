import {readFileSync,existsSync} from 'node:fs';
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
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Verified ${posts.length} unique articles, all ${wp.posts.length} WordPress routes, and referenced local assets. No unsafe article HTML.`);
