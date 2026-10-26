import {getNewswirePosts} from '../../../lib/newswire';
import {markdownLabel,markdownUrl,markdownResponse,origin} from '../../../lib/agent-content.mjs';
export const dynamic='force-static';
export async function GET(){
 const posts=await getNewswirePosts();
 return markdownResponse('# Outdoor Pulse Newswire\n\nDaily briefs and weekly deep dives on the outdoor industry. This is a separate publication from Jeff Brines\'s personal essays. Byline: Outdoor Pulse.\n\n'+posts.map(p=>`- [${markdownLabel(p.title)}](${markdownUrl(p.path)}): ${p.date.slice(0,10)}; ${p.type}. ${p.summary}`).join('\n')+'\n',origin+'/newswire/');
}
