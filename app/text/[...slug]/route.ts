import {getPosts,getPost} from '../../../lib/content';
import {getNewswirePosts} from '../../../lib/newswire';
import {articleMarkdown,markdownResponse,origin} from '../../../lib/agent-content.mjs';

export const dynamic='force-static';
export const dynamicParams=false;
export async function generateStaticParams(){
 const posts=[...await getPosts(),...await getNewswirePosts()];
 return posts.map(post=>({slug:post.path.split('/').filter(Boolean).map(decodeURIComponent)}));
}
export async function GET(_request:Request,{params}:{params:Promise<{slug:string[]}>}){
 const {slug}=await params;
 const path='/'+slug.join('/')+'/';
 const newswire=path.startsWith('/newswire/');
 const post=newswire?(await getNewswirePosts()).find(p=>p.path===path):await getPost(path);
 if(!post)return new Response('Not found\n',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}});
 return markdownResponse(articleMarkdown(post,{newswire}),origin+post.path);
}
