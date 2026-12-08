# W651: keep /search/ and /offline/ out of search results, and fit document descriptions to a search snippet

**Date:** 8 December 2026. **Written after the last source edit and after the final build.** No content/ file changed.

## Owner direction
- **The survey:** after W650's live Rich Results Test, the owner asked what SEO work was left. Two site items and a PageSpeed check were offered.
- **The answer:** "yes do item 1 and 2 and run the PageSpeed check".

## What changed
| Item | Change |
|---|---|
| 1. noindex | BaseHead.astro gains an optional `noindex` prop, which emits `<meta name="robots" content="noindex">`. Base.astro passes it through. **search.astro and offline.astro set it.** /search/ is an empty Pagefind box until JavaScript runs, and /offline/ is the service-worker fallback. **/search/ leaves sitemap.xml** (now 52 entries); /offline/ was already absent. robots.txt stays `Allow: /`, so crawlers can still see the noindex |
| 2. Snippet descriptions | extract-meta.mjs also emits `metaDescription`, which only the document page's `<meta name="description">` uses (and through BaseHead, og:description and the JSON-LD description). **A description of 160 characters or fewer is kept whole. A longer one is cut to 155** with the existing `truncate()`, and a sentence-end cut must keep at least 70% of that. **The cards, the RSS feed, the podcast feed and the share images keep the 185 text unchanged.** 14 of 41 document descriptions change. They now run 96 to 159 characters, and every page in dist is at most 159 |

## Reviews
| Reviewer | Result |
|---|---|
| Fresh code reviewer (general-purpose, not an author) | **No blocking defect.** Callers of Base and BaseHead are unaffected because the prop is optional. Nothing reads the sitemap path list. Every document has a non-empty `metaDescription`. `astro check` still shows only the known `[...slug].astro` error. Pagefind ignores robots meta. **Acted on:** F1, two descriptions that already fit at 159 chars were being cut mid-clause (now kept whole); F2, the 50% sentence floor left snippets as short as 80 chars that dropped the page's point (raised to 70% for this cut only); F3, the comment carried a count and change history (both removed). **Not acted on:** F4, /404.html has no noindex. CloudFront serves it with status 404, so it is not indexed |

## PageSpeed Insights (live site, 8 Dec 2026, before this change deployed)
| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| /technique/body_contact_and_battles/ (heaviest page), mobile | 98 | 100 | 100 | 100 |
| /, mobile | 100 | 100 | 100 | 100 |
| /, desktop | — | — | 96 | — |

- **Mobile Largest Contentful Paint:** 1.8 s on the heaviest page and 0.9 s on the home page. CLS is at most 0.005.
- **The desktop 96:** one console error, "Failed to update a ServiceWorker … An unknown error occurred when fetching the script". A direct fetch of /sw.js returns 200 text/javascript, so it was read as the lab environment refusing the fetch, not a site fault.
- **Opportunities listed on the heaviest page:** render-blocking requests, unused or unminified JavaScript, forced reflow, and touch-target spacing on mobile. None is acted on here.
- **No field data:** PageSpeed Insights shows no real-user data for the site, so every figure is a lab figure.

## Gates (on the final tree)
- **Build:** `npm run build` (absolute binary) exits 0. extract-meta reports 0 warnings, and check-links resolves every internal link.
- **dist:** noindex is present on /search/ and /offline/ and nowhere else among the checked pages. The sitemap has no /search/. No meta description is over 160 characters.
- **Python gates:** check_links, check_facts, check_absolutes, check_geometry, check_secrets and check_counts each exit 0.

## Dimension coverage
- **D1–D14:** out of scope; no content change.
- **D15:** the dist checks above. No site-reviewer was dispatched, because both changes are in the head and nothing visible on any page changed.

## What this method could not have found
- **Google's real truncation:** Google cuts snippets by pixel width, and it often writes its own. Only live search results or Search Console will show whether the "…" is gone.
- **When /search/ drops out:** the noindex takes effect only when Google and Bing recrawl the page.
- **The search page at runtime:** it was not opened in a browser after this change. Only the source diff (one prop) and the rebuilt Pagefind assets were checked.
