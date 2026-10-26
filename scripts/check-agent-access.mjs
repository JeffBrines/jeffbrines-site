import assert from 'node:assert/strict';
import sanitizeHtml from 'sanitize-html';

const base=process.argv[2]||'http://127.0.0.1:5176';
const origin='https://jeffbrines.com';
async function read(path){const response=await fetch(base+path);assert.equal(response.status,200,path);return {response,text:await response.text()};}
const guide=await read('/llms.txt');
assert.match(guide.response.headers.get('content-type'),/text\/plain/);
assert.match(guide.text,/fictional company/i);
assert.match(guide.text,/2024/);
const robots=await read('/robots.txt');assert.match(robots.text,/Allow: \//);
assert.match(robots.text,/Disallow: \/api\//);
let total=0;
for(const index of ['/writing/index.md','/newswire/index.md']){
 const {text,response}=await read(index);assert.match(response.headers.get('content-type'),/text\/markdown/);
 const urls=[...text.matchAll(/\]\((https:\/\/jeffbrines.com\/text\/[^)]+)\)/g)].map(m=>m[1]);
 assert.ok(urls.length>0,index);
 // Bound concurrency so this also works as a courteous production smoke check.
 for(let i=0;i<urls.length;i+=6)await Promise.all(urls.slice(i,i+6).map(async url=>{
  const path=new URL(url).pathname;
  const {response,text}=await read(path);
  const canonical=origin+path.replace(/^\/text/,'');
  assert.match(response.headers.get('content-type'),/text\/markdown/);
  assert.ok(response.headers.get('link').includes(`<${canonical}>; rel="canonical"`));
  assert.ok(text.startsWith('# '));assert.ok(text.includes('Canonical URL: '+canonical));
  assert.ok(text.includes('Published: '));assert.ok(text.length>150);
  assert.ok(text.includes(path.startsWith('/text/newswire/')?'Author: Outdoor Pulse':'Author: Jeff Brines'));
 }));
 total+=urls.length;
}
for(const path of ['/','/about/','/projects/','/writing/jit-software-atlas/','/newswire/2026-10-26-daily/']){
 const {text}=await read(path);
 const visible=sanitizeHtml(text,{allowedTags:[],allowedAttributes:{}});
 assert.ok(visible.includes(path.includes('newswire')?'Outdoor Pulse':path.includes('writing')?'JIT software':path.includes('about')?'Selected experience':'Piper'),path+' server HTML');
 assert.ok(text.includes('rel="describedby"'));
 const schemas=[...text.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
 assert.ok(schemas.some(s=>s['@graph']?.some(n=>n['@id']===origin+'/#person')));
 if(path==='/projects/')assert.equal(schemas.find(s=>s['@type']==='ItemList').itemListElement.length,7);
 if(path.includes('/writing/')||path.includes('/newswire/')){
  assert.ok(text.includes('type="text/markdown"'));
  const schema=schemas.find(s=>s['@type']==='BlogPosting'||s['@type']==='NewsArticle');
  assert.equal(schema.author.name,path.includes('newswire')?'Outdoor Pulse':'Jeff Brines');
 }
}
const projects=await read('/projects/index.md');
assert.match(projects.text,/Fictional company and generated demo figures/);
assert.match(projects.text,/In beta/);
const missing=await fetch(base+'/text/not-a-public-article/');assert.equal(missing.status,404);
console.log(`Verified ${total} full Markdown articles, both indexes, project context, unknown-path 404, crawl policy, server-rendered content, discovery links, and JSON-LD.`);
