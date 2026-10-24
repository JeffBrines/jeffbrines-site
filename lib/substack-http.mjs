import {timingSafeEqual} from 'node:crypto';
import {FEED_URL} from './feed.mjs';

export const USER_AGENT='JeffBrinesSite/1.0 (+https://jeffbrines.com; personal RSS syndication)';
export const RSS_HEADERS={Accept:'application/rss+xml, application/xml;q=0.9, text/xml;q=0.8','User-Agent':USER_AGENT};
export const RELAY_URL='https://jeffbrines-site.vercel.app/api/substack-feed/';

export async function boundedBody(response,max){
 if(!response.ok)throw new Error(`Fetch failed: HTTP ${response.status}`);
 if(Number(response.headers.get('content-length'))>max)throw new Error('Response exceeds size limit');
 const chunks=[];let size=0;
 for await(const chunk of response.body){size+=chunk.byteLength;if(size>max)throw new Error('Response exceeds size limit');chunks.push(chunk);}
 return Buffer.concat(chunks);
}

// GitHub's hosted runners cannot fetch this public feed directly. This endpoint
// fetches only Jeff's fixed RSS URL; it accepts no caller-supplied upstream URL.
export async function relayFeed(request,{token=process.env.SUBSTACK_SYNC_TOKEN,fetcher=fetch}={}){
 const authorization=Buffer.from(request.headers.get('authorization')||'');
 const expected=Buffer.from('Bearer '+(token||''));
 const headers={'Cache-Control':'no-store'};
 if(!token||authorization.length!==expected.length||!timingSafeEqual(authorization,expected)){
  return new Response('Unauthorized',{status:401,headers});
 }
 try{
  const upstream=await fetcher(FEED_URL,{headers:RSS_HEADERS,signal:AbortSignal.timeout(30000),redirect:'error',cache:'no-store'});
  const body=await boundedBody(upstream,10_000_000);
  return new Response(new Uint8Array(body),{headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}});
 }catch{
  return new Response('Substack feed unavailable',{status:502,headers});
 }
}
