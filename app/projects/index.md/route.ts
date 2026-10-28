import {portfolioProjects,serviceApproach} from '../../../lib/projects';
import {markdownResponse,origin} from '../../../lib/agent-content.mjs';
export const dynamic='force-static';
export function GET(){
 return markdownResponse('# Selected projects — Jeff Brines\n\nCanonical URL: https://jeffbrines.com/projects/\n\nDescriptions below are Jeff Brines\'s own account of his work.\n\n'+serviceApproach.title+'\n\n'+serviceApproach.description+'\n\n'+serviceApproach.foundation+'\n\n'+portfolioProjects.map(p=>`## ${p.name}\n\n${p.type}\n\n${p.description}\n\n${p.approach ? p.approach+'\n\n' : ''}${p.details ? p.details+'\n\n' : ''}${p.note ? 'Screenshot context: '+p.note+'\n\n' : ''}Link: ${p.url}\n`).join('\n'),origin+'/projects/');
}
