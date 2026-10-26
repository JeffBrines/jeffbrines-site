import {getPosts,summarize,siteUrl} from '../../../lib/content';
import {markdownLabel,markdownUrl,markdownResponse} from '../../../lib/agent-content.mjs';
export const dynamic='force-static';
export async function GET(){
 const posts=await getPosts();
 return markdownResponse('# Writing by Jeff Brines\n\nFull public articles. Dates are original publication dates. Follow each Markdown link for the complete article, its canonical URL, and source attribution.\n\n'+posts.map(p=>`- [${markdownLabel(p.title)}](${markdownUrl(p.path)}): ${p.date.slice(0,10)}; ${p.source}. ${summarize(p).excerpt}`).join('\n')+'\n',siteUrl+'/writing/');
}
