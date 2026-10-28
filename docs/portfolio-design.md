# Portfolio presentation

The homepage and Projects page share two substantial project features (Jambr and Piper), supporting business systems (Bedrock and BlueTop), two concise technical projects (openfpa and benchrail), and Atlas as a personal experiment. The screenshot picker is the only new client component. It has explicit button labels and pressed states, keyboard activation, stable image frames, and full-size image links. There are no autoplay previews, scroll reveals, or added dependencies.

The layout uses the existing Space Grotesk, warm neutral backgrounds, dark green, and lime accent. `app/refinement.css` holds the scoped presentation changes after the existing base styles. Keep article text and URLs unchanged.

## Asset provenance

Jambr screenshots were copied from its public marketing homepage on October 26, 2026:

- https://www.jambr.co/_next/image?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Foverview.3z6py73wv5fbi.webp&w=3840&q=75
- https://www.jambr.co/_next/image?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fbudget.418qoxnpmbh1t.webp&w=3840&q=75

The source page identifies them as a real build with financial figures scaled by a fixed factor. These are public marketing assets, not captures from an authenticated customer workspace.

Atlas screenshots are the existing captures in `public/media/manual/jit-software-atlas/`, originally prepared for Jeff's Atlas article.

## Design reference

Reviewed https://github.com/elayadesign/redesign-skill/blob/main/skills/redesign-existing-projects/SKILL.md for hierarchy, spacing, proof placement, and interaction-state auditing. Jeff's brief takes precedence over that skill's font substitutions, gradient text, floating navigation, artificial content entrances, and other prescriptive effects. No global skill was installed or project instructions replaced.


## Piper-first local preview (2026-10-26)

Piper and Jambr lead the portfolio. Bedrock and BlueTop are supporting descriptions without client names, screenshots, or unverified outcome claims. Atlas remains an experiment linked to the JIT software article.

Piper screenshots show its actual React interface rendered in an isolated local copy with a generated fictional dataset and fictional company. No live API or client database was connected. The capture fixture intercepts fetch requests; unsupported endpoints return an error instead of reaching a backend. Prior-year hardcoded figures were removed from the capture copy. Only reviewed raster screenshots belong in public assets; the capture application does not. These figures illustrate the interface and are not customer results.


## Jambr leads (2026-10-27)

Reviewed the updated public landing page at https://www.jambr.co/. Jambr now leads the homepage, projects page, Markdown and agent guide. Its positioning is connected operations for the trades: shared records for work, money and decisions that both people and their chosen AI can use. The description explains Jeff's use on his own builds and reuse of those foundations in custom systems. No Palantir comparison or unsupported automation promises are published. Existing beta context remains.

New assets copied unchanged from the public landing page:
- Jobs: `/_next/static/immutable/media/henley-jobs-list.3f8aphmrq0gxc.png` — October 2026 Henley jobs view.
- AI: `/_next/static/immutable/media/agent.2huoa12kunx3k.webp` — earlier public AI example, with scaled dollar figures. Its visible response references August; the source landing page labels its capture September, so the portfolio simply labels it an earlier example.

Each screen carries its own caption; the jobs image is not incorrectly described as scaled demo data. No private Jambr connector records or client app data were accessed for these assets.


## Custom solution framing (2026-10-28)

Reviewed the current landing-page source and positioning notes in the Jambr checkout (`BidBuddy/app/page.tsx` and `docs/brand/public-identity.md`, repository `JeffBrines/bidboard`). That checkout contains ongoing landing-page edits and was read only. Jeff clarified that Piper started his shift toward cSaaS (Custom Software as a Solution).

Jambr stays first; its construction description and own-instance screenshots remain. Piper explains the origin of the broader professional direction. The shared portfolio introduction explains that each engagement begins with the business's needs; reusable records, permissions, financial logic, workflows and AI connections accelerate delivery and leave more time for business-specific work and testing. The examples are not a fixed package every client must adopt. Existing Jambr may already fit a GC; gaps are scoped individually. No universal cost, speed or quality guarantee is added. About, the agent guide, project Markdown and structured data carry the same distinction.
