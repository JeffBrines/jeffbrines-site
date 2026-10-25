export const dynamic='force-static';
import {getPosts,siteUrl} from '../../lib/content';
import {getNewswirePosts} from '../../lib/newswire';
export async function GET(){const posts=await getPosts();const newswire=await getNewswirePosts();const urls=['/','/writing/','/newswire/','/about/','/projects/','/contact/','/photography/',...posts.map(p=>p.path),...newswire.map(p=>p.path)];return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+siteUrl+path.replace(/&/g,'&amp;')+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});}
