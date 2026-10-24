import {readFile,writeFile,mkdir,rename,access} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {FEED_URL,parseFeed,mergePosts,normalizedTitle,mediaAllowed} from '../lib/feed.mjs';
const digest=value=>createHash('sha256').update(value).digest('hex');
const userAgent='JeffBrinesSite/1.0 (+https://jeffbrines.com; personal RSS syndication)';
const exists=async path=>access(path).then(()=>true,()=>false);
async function boundedBody(response,max){
 if(!response.ok)throw new Error(`Fetch failed: HTTP ${response.status}`);
 if(Number(response.headers.get('content-length'))>max)throw new Error('Response exceeds size limit');
 const chunks=[];let size=0;
 for await(const chunk of response.body){size+=chunk.byteLength;if(size>max)throw new Error('Response exceeds size limit');chunks.push(chunk);}
 return Buffer.concat(chunks);
}
export async function synchronize({root=process.cwd(),fetcher=fetch,refresh=false}={}){
 const read=async name=>JSON.parse(await readFile(resolve(root,'content',name),'utf8'));
 const [wp,sub,manual]=await Promise.all(['wordpress.json','substack.json','manual.json'].map(read));
 const archive=mergePosts(mergePosts(wp.posts,sub.posts),manual.posts);
 const response=await fetcher(FEED_URL,{headers:{Accept:'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8','User-Agent':userAgent},signal:AbortSignal.timeout(30000),redirect:'error'});
 const feed=parseFeed((await boundedBody(response,10_000_000)).toString('utf8'));
 const incoming=[];const skipped=[];let unchanged=0,images=0;
 for(const item of feed){
  if(item.preview){skipped.push(item.title);continue;}
  const existing=archive.find(p=>p.sourceUrl===item.sourceUrl||normalizedTitle(p.title)===normalizedTitle(item.title));
  const hash=digest(item.raw);
  if(existing?.rawContentHash===hash&&!refresh){unchanged++;continue;}
  let html=item.html;
  const urls=[...new Set([...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&')))];
  for(const url of urls){
   if(!mediaAllowed(url))throw new Error('Unapproved article image host');
   const imageResponse=await fetcher(url,{headers:{'User-Agent':userAgent},signal:AbortSignal.timeout(30000),redirect:'error'});
   const type=imageResponse.headers.get('content-type')?.split(';')[0].toLowerCase();
   const extension={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','image/avif':'avif'}[type];
   if(!extension)throw new Error('Unsupported article image type');
   const bytes=await boundedBody(imageResponse,15*1024*1024);
   const relative='/media/substack/'+digest(url)+'.'+extension;
   const file=resolve(root,'public'+relative);
   if(!await exists(file)){await mkdir(dirname(file),{recursive:true});await writeFile(file+'.tmp',bytes);await rename(file+'.tmp',file);images++;}
   html=html.split(url.replace(/&/g,'&amp;')).join(relative).split(url).join(relative);
  }
  const {raw,preview,...fields}=item;
  incoming.push({...existing,...fields,path:existing?.path||item.path,date:existing?.date||item.date,html,rawContentHash:hash,image:html.match(/<img[^>]+src="([^"]+)"/)?.[1]||null});
 }
 if(incoming.length){
  const filename=resolve(root,'content/substack.json');
  await writeFile(filename+'.tmp',JSON.stringify({...sub,posts:mergePosts(sub.posts,incoming)},null,2)+'\n');
  await rename(filename+'.tmp',filename);
 }
 return {imported:incoming.length,unchanged,images,skipped,total:mergePosts(archive,incoming).length};
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 synchronize({refresh:process.argv.includes('--refresh')}).then(result=>{
  console.log(JSON.stringify(result));
  if(result.skipped.length)console.warn(`Skipped ${result.skipped.length} paid or incomplete previews; existing full articles were retained.`);
 }).catch(error=>{console.error('Substack sync failed:',error.message);process.exitCode=1;});
}
