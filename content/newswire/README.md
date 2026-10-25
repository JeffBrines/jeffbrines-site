# The Jeff Brines Outdoor Pulse Newswire

This folder contains markdown files for the newswire section of jeffbrines.com — a business-wire style feed of daily bike, ski/snow, and outdoor industry news briefs (plus a weekly deep dive on Mondays).

## Publishing Interface

To publish a new post:
1. Add a single markdown file to this folder
2. Commit and push to `main`
3. The site rebuilds automatically via Vercel

That's it. No other edits required.

## File Naming Convention

```
YYYY-MM-DD-daily.md   — Daily news brief
YYYY-MM-DD-weekly.md  — Weekly deep dive (published Mondays)
```

Examples:
- `2026-10-26-daily.md`
- `2026-10-27-weekly.md`

## Frontmatter Format

Every post requires YAML frontmatter at the top of the file:

```yaml
---
title: "Your Post Title Here"
date: 2026-10-26
type: daily
summary: "Optional one-sentence summary for listings."
---
```

### Required Fields

| Field   | Description                              | Example                           |
|---------|------------------------------------------|-----------------------------------|
| `title` | Post title (quoted string)               | `"Monday Market Movers"`          |
| `date`  | Publication date (YYYY-MM-DD)            | `2026-10-26`                      |
| `type`  | Either `daily` or `weekly`               | `daily`                           |

### Optional Fields

| Field     | Description                                    | Example                                   |
|-----------|------------------------------------------------|-------------------------------------------|
| `summary` | Short summary for the index page (max ~200 chars) | `"Fox Factory earnings, Trek layoffs..."` |

## Body Format

The body is standard Markdown. Supported elements:

- **Headings** (`##`, `###`, `####`)
- **Bold** (`**text**`)
- **Italic** (`*text*`)
- **Links** (`[text](url)`)
- **Unordered lists** (`-` or `*`)
- **Ordered lists** (`1.`, `2.`, etc.)
- **Tables** (GitHub-flavored markdown)
- **Blockquotes** (`>`)
- **Horizontal rules** (`---`)
- **Images** (`![alt](url)`)

External links automatically open in new tabs with secure attributes.

## Example Post

Here's a complete example:

```markdown
---
title: "Friday Outdoor Pulse: Trek Layoffs, Shimano Earnings, Snow Forecast"
date: 2026-10-23
type: daily
summary: "Trek announces restructuring, Shimano beats estimates, early snow in the Tetons."
---

## Bike Industry

**Trek Bicycle announces workforce reduction** — The Waterloo-based manufacturer confirmed Friday that it will reduce global headcount by 8%, citing continued softness in the North American market. [Full story →](https://example.com/trek)

**Shimano Q3 earnings beat consensus** — The Japanese components giant reported ¥112B in revenue, driven by strong e-bike system sales in Europe. Stock up 4.2% in Tokyo trading.

## Snow & Ski

**La Niña strengthens** — NOAA's updated forecast shows moderate La Niña conditions developing, historically favorable for Pacific Northwest snowpack.

| Resort | Base Depth | New Snow (24hr) |
|--------|-----------|-----------------|
| Jackson Hole | 12" | 6" |
| Grand Targhee | 18" | 8" |
| Big Sky | 8" | 4" |

## Quick Hits

- **Osprey** acquired by mystery buyer; announcement expected next week
- **Garmin** firmware update fixes Edge 1050 battery drain
- **REI** dividend announcement moved to November 15

---

*The Outdoor Pulse is published weekday mornings. Weekly deep dives on Mondays.*
```

## Validation

Malformed posts are skipped with a warning during build — they won't break the site, but they won't appear either. Run `npm run check` locally to validate before pushing.

Common validation issues:
- Missing required frontmatter fields (`title`, `date`, `type`)
- Invalid date format (must be `YYYY-MM-DD`)
- Invalid type (must be `daily` or `weekly`)
- Filename doesn't match `YYYY-MM-DD-(daily|weekly).md` pattern

## Live Pages

- **Index**: [/newswire/](/newswire/)
- **RSS Feed**: [/newswire/feed.xml](/newswire/feed.xml)
- **Individual posts**: `/newswire/YYYY-MM-DD-daily/` or `/newswire/YYYY-MM-DD-weekly/`
