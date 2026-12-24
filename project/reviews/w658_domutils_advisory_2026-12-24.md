# W658: domutils advisory (24 Dec 2026)

## Why

Dependabot alert #48 (moderate) appeared on the push of 3ebf2258: `domutils` 3.1.0–4.0.2,
"Deeply nested documents make find() and findAll() take quadratic time". It is patched
in 4.1.0. The only old copy was `astro` → `svgo@4.1.0` → `css-select@6.0.0` →
`domutils@3.2.2`. node-html-parser's `css-select@7` already had 4.1.2.

## Change

`site/package.json` overrides gain `"domutils": "^4.1.0"`, beside the existing
`css-what` pin, for the same reason: no svgo release depends on css-select 7 yet. The
OPEN_ITEMS row for removing the override now covers both pins.

## Verified

- `npm audit`: 0 vulnerabilities. `npm ls --all` exits 0. One `domutils`, at 4.1.2.
- svgo smoke test with `preset-default`: `g rect + rect` matched the second rect only
  and was inlined. `.a > rect:not(.b)` matched two elements and correctly stayed in
  `<style>` (inlineStyles' only-matched-once rule). node-html-parser's
  `querySelectorAll('div > a.x')` still matches.
- Full `npm run build` with the absolute npm binary: exit 0, check-links clean.
- check_links, check_facts and check_secrets exit 0. No `content/` file changed.

## What this method could not have found

A domutils 4 behaviour change under css-select 6 that only shows on selectors svgo
meets in this site's SVGs and the smoke test did not use. svgo is reached only through
Astro's SVG handling, which this site does not enable (no svg setting in
`astro.config.mjs`). So today the svgo path is dead code, and only the import is exercised.
