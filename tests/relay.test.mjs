import test from 'node:test';
import assert from 'node:assert/strict';
import {relayFeed,boundedBody} from '../lib/substack-http.mjs';
import {FEED_URL} from '../lib/feed.mjs';

test('RSS relay rejects absent and incorrect credentials before contacting Substack',async()=>{
 const fetcher=()=>{throw new Error('Must not fetch');};
 for(const token of [undefined,'test-token']){
  const response=await relayFeed(new Request('https://example.test/api/substack-feed/'),{token,fetcher});
  assert.equal(response.status,401);
 }
 const response=await relayFeed(new Request('https://example.test/',{headers:{Authorization:'Bearer wrong-token'}}),{token:'test-token',fetcher});
 assert.equal(response.status,401);
});

test('RSS relay fetches only the fixed publisher URL and does not forward its credential',async()=>{
 const request=new Request('https://example.test/api/substack-feed/?url=https://evil.test',{headers:{Authorization:'Bearer test-token'}});
 const response=await relayFeed(request,{token:'test-token',fetcher:async(url,options)=>{
  assert.equal(url,FEED_URL);
  assert.equal(options.headers.Authorization,undefined);
  assert.equal(options.redirect,'error');
  return new Response('<rss/>');
 }});
 assert.equal(response.status,200);
 assert.equal(response.headers.get('cache-control'),'no-store');
 assert.equal(await response.text(),'<rss/>');
});

test('RSS relay reports upstream errors and bounds response bodies',async()=>{
 const request=new Request('https://example.test/',{headers:{Authorization:'Bearer test-token'}});
 const response=await relayFeed(request,{token:'test-token',fetcher:async()=>new Response('blocked',{status:403})});
 assert.equal(response.status,502);
 await assert.rejects(boundedBody(new Response('too large'),3),/size limit/);
});
