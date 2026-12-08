# W650: give each Article its share card as `image`

**Date:** 7 December 2026. Written after the last edit and after the final build. The live check was added on 8 December 2026, after the deploy.

## Owner direction
- **The owner's report:** the Rich Results Test on /positions/defender/ showed "Missing field 'image' (optional)", a non-critical issue on the Article.
- **The request:** "check this and also check the Google's Rich Results Test yourself against multiple pages once this has been fixed".

## What changed
- **site/src/components/BaseHead.astro:** the Article node gains `image`, an ImageObject with the page's own 1200×630 share card (url, width, height).
  - It is the same card og:image already points at, from og.json.
  - It is emitted only when that card was written, under the same rule as og:image.
- **No content/ change, and no other structured-data change.**

## Gates
- **Build:** `npm run build` (absolute binary) exits 0, and check-links is clean.
- **dist check:** 41 Article nodes, and none lacks `image`.
- **Live check, run 8 December 2026 after the deploy:** Google's Rich Results Test, in Chrome, on six live pages, crawled 10:03–10:05. **No page shows an error or a non-critical issue.**

  | Page | Valid items detected |
  |---|---|
  | /positions/defender/ | 3: Articles, Breadcrumbs, Paywalled content |
  | /technique/skating/ | 3: Articles, Breadcrumbs, Paywalled content |
  | /systems/faceoffs/ | 3: Articles, Breadcrumbs, Paywalled content |
  | /positions/ (section page) | 1: Breadcrumbs |
  | /podcast/ | 1: Breadcrumbs |
  | / (home) | 1: Breadcrumbs |

  - "Missing field 'image'" is gone from the defender page.
  - "Paywalled content" is the test's name for the `isAccessibleForFree` marker on the Article. It is valid and marks the content free. The hub, podcast and home pages carry the same marker on their WebSite node, and the test does not report it there.
  - The absent `datePublished` is not flagged.
- **No site-reviewer:** the change is to JSON-LD in the head, with nothing visible on the page.

## Dimension coverage
- **D1–D14:** out of scope; no content change.
- **D15:** the build, the dist check and the live Rich Results Test above.

## What this method could not have found
- Whether Google prefers a different aspect ratio. It recommends several sizes, and only the 1.91:1 card exists.
- **Whether Google uses the PodcastEpisode nodes.** The Rich Results Test does not report that type at all, so a clean result says only that they cause no error.
