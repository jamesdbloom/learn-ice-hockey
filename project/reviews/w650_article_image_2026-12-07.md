# W650: give each Article its share card as `image`

**Date:** 7 December 2026. Written after the last edit and after the final build.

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
- **Live check, not yet run:** the Rich Results Test can only be run once this commit has deployed. Its results go to the owner in the session, and into the next record if anything needs fixing.
- **No site-reviewer:** the change is to JSON-LD in the head, with nothing visible on the page.

## Dimension coverage
- **D1–D14:** out of scope; no content change.
- **D15:** the build and the dist check above. The live Rich Results Test comes after the push.

## What this method could not have found
- Whether Google prefers a different aspect ratio. It recommends several sizes, and only the 1.91:1 card exists.
