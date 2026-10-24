import {relayFeed} from '@/lib/substack-http.mjs';

export const dynamic='force-dynamic';
export const runtime='nodejs';
export const maxDuration=40;

export async function GET(request:Request){
 return relayFeed(request);
}
