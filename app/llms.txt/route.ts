import {serviceApproach} from '../../lib/projects';
export const dynamic='force-static';
export function GET(){
 return new Response(`# Jeff Brines

> Custom software and applied AI, informed by finance, operations, and product leadership. Based in Teton Valley, Idaho.

Jeff builds software and AI systems for companies through GuideRail, often replacing expensive SaaS tools and spreadsheet sprawl. His work includes FP&A and forecasting, internal applications, workflow automation, and data pipelines. He has served as CFO and CPO at venture-backed companies and spent 11 years at FactSet.

${serviceApproach.title}

${serviceApproach.description}

${serviceApproach.foundation}

Piper started Jeff’s shift toward cSaaS (Custom Software as a Solution): custom systems built around each business’s needs using proven reusable components. The portfolio shows examples of that work, not a fixed product every client must adopt.

Jambr is the lead portfolio example: connected operations for the trades, bringing jobs, bids, costs, schedules, and field notes into a shared system of record that people and their chosen AI can work with. Its screenshots show Jeff’s own instance, used on his builds. For another general contractor, the existing system may fit; gaps are addressed through scoped customization. Piper follows as the financial software example and the origin of his cSaaS direction. Piper's screenshots use a fictional company and generated demo figures, not client results. Jambr is in beta and used by several construction firms. Atlas is a personal JIT software experiment (Swift iOS, web, and MCP), not the primary business case study. The downloadable résumé is dated 2024; the About page and LinkedIn describe more recent work.

The site serves full article bodies and project descriptions in HTML without requiring JavaScript. Markdown indexes and article versions are generated from the same public content on every build, including Substack imports. Each article includes its canonical URL, publication date, and source attribution. Outdoor Pulse has a separate byline and feed from Jeff's personal writing.

## Background and work

- [About Jeff](https://jeffbrines.com/about/): Current work, career history, and the dated résumé.
- [Projects in Markdown](https://jeffbrines.com/projects/index.md): Jambr, Piper, Bedrock, BlueTop, openfpa, benchrail, and Atlas; project context and screenshot caveats.
- [Contact](https://jeffbrines.com/contact/): Project and role inquiries. Email: jeff.brines@gmail.com.
- [GuideRail](https://guiderail.io/): Jeff's advisory and software work.
- [LinkedIn](https://www.linkedin.com/in/jeff-brines1/): Professional profile.
- [GitHub](https://github.com/JeffBrines): Public repositories. A repository's presence alone does not imply original authorship; some are forks.

## Writing

- [Complete article index in Markdown](https://jeffbrines.com/writing/index.md): Links to full Markdown articles, including archived WordPress posts, Substack articles, and posts published directly here.
- [Writing RSS](https://jeffbrines.com/feed.xml): Latest 30 articles, with full content.
- [Substack](https://jeffbrines.substack.com/): Newsletter and syndicated source.

## Optional

- [Outdoor Pulse index in Markdown](https://jeffbrines.com/newswire/index.md): Jeff made his outdoor-industry business intelligence wire public so others can follow what matters on the business side. Includes his explanation of why he publishes it. Daily briefs and weekly deep dives retain the Outdoor Pulse byline.
- [Outdoor Pulse RSS](https://jeffbrines.com/newswire/feed.xml): Separate newswire feed.
- [Photography](https://jeffbrines.com/photography/): Personal photography.
- [Sitemap](https://jeffbrines.com/sitemap.xml): Canonical public page URLs.
`,{headers:{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'}});
}
