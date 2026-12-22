# W656: dependency security fixes (22 Dec 2026)

## Why

GitHub reported three open Dependabot alerts (#43, #44, #45, all moderate) on
`css-what` < 8.1.0 in `site/package-lock.json`: two call-stack exhaustions on deeply
nested selectors, and raw CSS delimiters re-emitted in selectors. Dependabot's own
security update had failed five times ("latest possible version that can be installed
is 6.2.2 because of conflicting dependencies"). Two parents held `css-what` back:
- `node-html-parser@9.0.0` → `css-select@5` → `css-what@6.2.2`
- `astro@7.4.7` → `svgo@4.1.0` → `css-select@6` / `css-what@7`

`npm audit` also reported two advisories GitHub had not raised yet: `parse5` 7.0.0–8.1.0
(high, denial of service through low-surrogate pairing, via `hast-util-from-html` and
`hast-util-raw`) and `semver` 7.0.0–7.8.5 (moderate, ReDoS in range parsing).

## Change (site/package.json, site/package-lock.json)

- `node-html-parser` ^9.0.0 → ^9.0.22, which depends on `css-select@7` → `css-what@^8`.
- `"overrides": { "css-what": "^8.1.0" }`, for svgo's `css-select@6`, which still
  asks for `css-what@^7`. No svgo release asks for 8 yet (latest is 4.1.0). Remove the
  override once one does.
- `npm audit fix` (no `--force`): `parse5` → 8.1.1 (by moving its parents `hast-util-from-html` 2.0.3 → 2.1.0 and `hast-util-raw` 9.1.0 → 9.2.2), and `semver` → 7.8.6.
- A plan row tracks removing the override.

## Verified

- `npm audit`: 0 vulnerabilities. `npm ls --all` exits 0.
- One `css-what`, at 8.1.0, everywhere in the tree.
- svgo smoke test: `optimize()` with `preset-default` parsed and inlined the style
  `.a > rect:not(.b)` onto the matching element. So css-select 6 works with css-what 8.
- node-html-parser smoke test: `querySelectorAll('div > a.x')` matches.
- A commit-gate ran its own fresh build: exit 0. It found every lockfile URL on registry.npmjs.org and lockfileVersion still 3.
- Full `npm run build` with the absolute npm binary: exit 0, check-links clean. It
  exercises node-html-parser in build-downloads, check-links and check-crisis-nowrap.
- check_links, check_facts, check_absolutes, check_geometry, check_secrets,
  check_counts and check-arrivals all exit 0.

Also checked, nothing to act on: no open issues, no open PRs, only `main`, all recent
CI and Deploy runs green. Code scanning is not set up (no analysis). Secret-scanning
alerts could not be read, because the gh token lacks the `admin:repo_hook` scope.

## What this method could not have found

A behaviour change in css-what 8 that only shows on selectors this site does not use,
or a byte-level change in built output. dist was rebuilt, not diffed against the
previous build.
