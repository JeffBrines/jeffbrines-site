import {NextResponse,type NextRequest} from 'next/server';
import legacyMedia from './content/legacy-media.json';
import legacyIds from './content/legacy-ids.json';
const lookup=(map:Record<string,string>,key:string)=>Object.hasOwn(map,key)?map[key]:null;
export function proxy(request:NextRequest){
 if(!['GET','HEAD'].includes(request.method))return NextResponse.next();
 const url=request.nextUrl;
 let path=url.pathname;try{path=decodeURI(path);}catch{}
 const id=url.searchParams.get('p')||url.searchParams.get('page_id');
 const target=lookup(legacyMedia,path)||(id?lookup(legacyIds,id):null)||(/^\/feed\/?$/.test(path)?'/feed.xml':null)||(/^\/page\/\d+\/?$/.test(path)?'/writing/':null);
 return target?NextResponse.redirect(new URL(target,url.origin),301):NextResponse.next();
}
export const config={matcher:[
 '/wp-content/uploads/:path*','/feed','/page/:path*',
 {source:'/:path*',has:[{type:'query',key:'p'}]},
 {source:'/:path*',has:[{type:'query',key:'page_id'}]},
]};
