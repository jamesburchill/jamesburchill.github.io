# James Burchill

Personal site for James Burchill, systems architect, entrepreneur, author and instructor. Lead with entrepreneurship, product development, technology leadership and education. Lead with email updates and recent Vault writing. Keep the project referral short and preserve the inert publisher slots. Keep detailed fees on the JMG site. Present The Programmable Business as the current intellectual focus. Preserve the biography, Vault links, book, MCP instructions, games and personal projects. Direct project enquiries to https://jamesmediagroup.ca/services/#contact and keep personal correspondence separate. Keep other editorial links curated by hand. Never import a promotional feed.

The homepage, MCP pages and book use redesign.css and navigation.js. Refresh their 12-character SHA-256 query strings together on all affected pages including the try catalogue template when edited. Keep the portrait, sharing graphic, manifest and book download in place. Retired marketing pages are unindexed and direct existing users to support.

Links to other web hosts, including subdomains and partner redirects, open in a new tab. Keep local pages, fragments and email links in place. Preserve referral disclosures and tracking URLs.

The homepage uses `recent-writing.js` to display the first three distinct articles in [The Vault’s RSS feed](https://vault.jamesburchill.com/feeds/rss.xml), newest first. Keep three working links in the Recent writing section of `index.html` as a fallback when JavaScript is disabled, the feed fails or fewer than three valid articles are available. Refresh the script’s 12-character SHA-256 query string when editing it.

## Local preview

From the repository root:

```sh
python3 -m http.server 8767 --bind 127.0.0.1
```

Open [the personal site](http://127.0.0.1:8767/).
The site uses static HTML, CSS, and JavaScript without dependency installation.

## Product referrals

Edit only `try/products.json` for products and sources. Copy the Pocket entry
under a new lowercase slug. Use full HTTPS URLs with literal ampersands.
For `?src=yt`, set the product’s `sources.yt` to its full partner-generated
YouTube URL. Missing or unknown sources use the default link. Disclose
the partnership wherever the URL is shared.

Run `python3 try/build.py` from the root and include the generated catalogue
and product HTML with the configuration. Preview at `/try/` and intercept
outbound navigation when testing redirects. The manual link works without
JavaScript. The generator never deletes old routes. Review old bookmarks
separately when retiring a product. Keep the catalogue template’s header,
footer and asset versions aligned with the other interior pages.

## Publishing

The book page is at `https://jamesburchill.com/blind-squirrel-method/`. The separate
`blindsquirrelmethod.com` domain forwards to this page; it does not replace the
site's GitHub Pages custom domain. Use permanent forwarding without masking.
The PDF download requires no registration. The editable book source is
`The Blind Squirrel Method.scriv`.
Compile that project using PDF and the project format
`The Blind Squirrel Method — Shareable PDF`, then replacing
`blind-squirrel-method/the-blind-squirrel-method.pdf`. Check the exported links,
page count and layout before publishing; update the page's file details if needed.

GitHub Pages publishes `main` from the repository root. `.nojekyll` serves the
files directly. Keep CNAME set to jamesburchill.com.

Before pushing, review the diff, check changed links/assets, and inspect affected
pages at desktop/mobile widths. After pushing, confirm the Pages build succeeds
for the expected commit and verify the public result. Preserve other site sections
and their independent documentation.

## MCP directory preparation — November 11, 2026

The MCP guide now links to a service-specific privacy policy at
`https://jamesburchill.com/mcp/privacy/` and includes Claude custom-connector
steps. These pages are published through the site’s established GitHub Pages
workflow; deployment evidence is recorded in the MCP service repository’s STATUS.md.
The service repository owns the protocol implementation, release status,
regression checks, and Claude directory preparation checklist. Publishing the
website does not deploy the separately hosted MCP service. No directory listing
is claimed by these pages.

## Public representative

The /agent/ directory mirrors the permanent public question links in https://agent.jamesburchill.com/sitemap.xml. It keeps its browser search and links to https://agent.jamesburchill.com/ for public enquiries. Keep agent/profile.json in sync with the live public profile. Withdraw the service link and restore the static profile before retiring the host.

The directory links both copies of the profile and A2A card. The public /.well-known/agent-card.json mirrors the agent host. Remove the website copy before disabling A2A.

Use the approved 000 representatives/publish.py workflow for the shared commercial source. Preserve the jmg HTML markers and directory headings. Direct HTML edits do not update Bailey. The public directory links all eleven permanent questions. Keep the searchable summaries, social preview, prices where applicable and both JSON mirrors aligned with the deployed representative.

## Missing pages

Keep 404.html root-relative for nested missing paths. Verify a genuine 404 after publishing. The parkedproject route uses an HTML refresh and accessible link. Publish and verify the Vault Explore destination first.
