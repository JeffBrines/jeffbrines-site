# jeffbrines.com

Jeff Brines's website, built with Next.js and hosted on Vercel. The complete article archive and images are stored in this private repository; WordPress and the earlier Sites preview are not runtime dependencies.

## Editing

Use `npm ci`, `npm run dev`, then run `npm run check`, `npm test`, `npx tsc --noEmit`, and `npm run build` before publishing. Push to main to deploy through the linked Vercel project. The original approved design is preserved from the Sites source commit a261d48875b748db29d8a107237bd0c5dd567378.

## Writing

Publish full public articles on https://jeffbrines.substack.com. The GitHub Actions workflow checks the RSS feed through an authenticated Vercel endpoint hourly at minute 17 (UTC), saves new or changed full articles and images, preserves established URLs, commits validated content, and invokes the Vercel deploy hook. GitHub scheduled runs can be delayed; the workflow can also be run manually from Actions. No changes means no redeploy. Failed imports leave the last deployed site intact; failed runs are visible in Actions. Paid or truncated previews are skipped.

Run `npm run sync` locally to import. Use `npm run sync -- --refresh` only when intentionally rebuilding imported content and media. Set `VERCEL_DEPLOY_HOOK` as a repository Actions secret, never in source. The same `SUBSTACK_SYNC_TOKEN` must be stored in Vercel production environment variables and GitHub Actions secrets. GitHub uses `SUBSTACK_FEED_RELAY` to reach the fixed `/api/substack-feed/` endpoint because Substack challenges direct requests from GitHub runners. The relay accepts no upstream URL and does not forward the token to Substack. Local imports use the public feed directly. A manual workflow run or a retry also invokes the deploy hook, so a failed publication can be retried even when the archive is unchanged.

For a standalone article, add a complete Post record to `content/manual.json` and put its assets in `public/media/manual/<slug>/`. See AGENTS.md for the content contract.

## Cutover

Keep the GoDaddy nameservers. Change only the apex web A record and www CNAME to the exact values returned by this Vercel project. Preserve Microsoft 365 mail records and every other subdomain. Verify HTTPS, redirects, the article archive, and Substack publishing before retiring Bluehost. Keep the original WordPress backup offline for rollback.
