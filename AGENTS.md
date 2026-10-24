# Jeff Brines's website

The source lives in this directory. This is the production Next.js site for Vercel. Articles and media are versioned in this repository; the scheduled GitHub Actions importer updates Substack content. The original Sites preview is a separate checkout at ../site. It does not use WordPress at runtime.

## Content rules
- Visual direction: less is more. Use a compact, content-first layout and matter-of-fact copy. Motion should provide useful feedback or understanding; omit abstract decoration, autoplay effects, and delayed content entrances. Keep GitHub, LinkedIn, Substack, Instagram, YouTube, and email prominent. Outdoor imagery is a supporting detail. Preserve reduced-motion support. Loading feedback should reflect actual pending content, never impose a minimum wait, and remain static with reduced motion. Use recognizable SVG brand icons with visible text labels for social links.
- Site copy is written for people considering hiring Jeff. Use direct language and specific, supported experience. Avoid motivational slogans, invented personal mottos, and generic claims about curiosity. Let his actual writing, projects, and photography convey personality.
- Preserve Jeff's supplied article text. Do not invent quotes, credentials, project statuses, or biographical facts.
- Never import drafts, private posts, WordPress feedback, comments, SQL, or the original backup ZIP into public source or assets.
- Keep every existing article `path` stable. Match syndicated posts by source URL, then normalized title. Don't delete older posts because they disappear from RSS.
- Files in `content/wordpress.json` and `content/substack.json` are the migration baseline. Substack imports update content/substack.json and public/media/substack/. Preserve archived posts even when they leave the feed.
- Manually supplied articles go into `content/manual.json` as complete Post records; assets go into `public/media/manual/<slug>/`. Use clean semantic HTML, proper headings, descriptive alt text, an original publication date, a unique `/writing/<slug>/` path, and `source: "manual"`. Do not overwrite syndicated posts without explicit direction.
- The downloadable résumé is explicitly dated 2024. LinkedIn is the current professional profile. Do not silently describe an old PDF as current.

## Validation and publishing
1. `node scripts/check-content.mjs`
2. `node --test tests/*.test.mjs`
3. `npx tsc --noEmit`
4. Run npm run build and deploy with Vercel in jeff-brines-projects; preserve the production project identity and custom domains. Do not publish this checkout through Sites.
5. Inspect affected pages, narrow phone layouts, and linked images. Never claim the live custom domain moved until DNS and HTTPS have been verified.

## Automatic imports
The hourly GitHub Actions workflow imports full public Substack articles through the authenticated Vercel RSS relay, plus local media. It commits only changed content after validation, then triggers the Vercel deploy hook. Failures preserve the last successful deployment. Paid previews are reported, never substituted for existing full articles. Never put deploy-hook URLs, tokens, SQL backups, or original WordPress archives in this repository.
