import {origin,personId,newswireId} from './agent-content.mjs';
export const identityGraph = {
 '@context':'https://schema.org',
 '@graph':[
  {'@type':'Person','@id':personId,name:'Jeff Brines',url:origin+'/about/',email:'mailto:jeff.brines@gmail.com',
   description:'Jeff Brines builds custom software and AI systems through GuideRail, drawing on experience in finance, operations, product leadership, and engineering.',
   knowsAbout:['Custom software','Applied AI','Financial planning and analysis','Product development','Business operations'],
   worksFor:{'@type':'Organization',name:'GuideRail',url:'https://guiderail.io/'},
   sameAs:['https://github.com/JeffBrines','https://www.linkedin.com/in/jeff-brines1/','https://jeffbrines.substack.com/','https://www.instagram.com/jeffbrines/','https://www.youtube.com/@JeffreyJim09']},
  {'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Jeff Brines',inLanguage:'en',publisher:{'@id':personId}},
  {'@type':'Organization','@id':newswireId,name:'Outdoor Pulse',url:origin+'/newswire/'}
 ]
};
