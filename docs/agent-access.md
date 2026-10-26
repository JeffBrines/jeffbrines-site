# Agent access

The human website remains the canonical source. Its public pages and full article bodies are server-rendered. No user-agent-dependent content or special ranking instructions are served.

## Entry points

- `/llms.txt`: concise profile and navigation guide, linked from the footer and HTML `rel="describedby"`.
- `/projects/index.md`: project descriptions, status/context, public links and screenshot caveats from `lib/projects.ts`, shared with the visible gallery.
- `/writing/index.md`: complete writing index, generated from `getPosts()`.
- `/newswire/index.md`: separate Outdoor Pulse index, generated from `getNewswirePosts()`.
- `/text/<canonical article path>/`: complete article Markdown, including canonical HTML URL, publication date, optional modified date, byline and source attribution. HTML advertises the alternate via `rel="alternate" type="text/markdown"`; responses link back to canonical HTML.

All text endpoints are built statically from the existing public content loaders. They do not read arbitrary paths, call private APIs, fetch source URLs, or import backup data. Unknown article paths return 404. Substack sync and new Newswire posts regenerate the indexes and Markdown on the normal deployment build. No separate sync job is required.

HTML-to-Markdown conversion preserves headings, lists, links, image descriptions and code. Tables remain sanitized HTML to retain row/column relationships and spans. Relative links resolve against the canonical article URL. Scripts/styles and unsafe URL protocols are removed. The original article HTML is unchanged.

Person and WebSite JSON-LD establish identity and social profiles. The projects page describes seven applications in an ItemList using the shared copy. Personal articles link to Jeff's Person ID; Outdoor Pulse articles use an Organization byline matching the visible publication byline. JSON-LD is safely serialized.

## Checks

Run the standard content checks, tests, TypeScript and build. Start the production build on port 5176, then run:

```
node scripts/check-agent-access.mjs
```

For a deployed check:

```
node scripts/check-agent-access.mjs https://jeffbrines.com
```

The HTTP check follows every Markdown article link with bounded concurrency, verifies content types/canonical headers/bylines, checks unknown-path 404s, and parses JSON-LD and initial HTML without running JavaScript. The test suite covers conversion fidelity, URL handling, source attribution and script-safe JSON serialization.

The guide follows the optional llms.txt proposal (https://llmstxt.org/). It is a convenience for agents, not a prerequisite for search or a ranking guarantee. Google's guidance emphasizes crawlable, helpful text and structured data that matches visible content: https://developers.google.com/search/docs/appearance/ai-features.
