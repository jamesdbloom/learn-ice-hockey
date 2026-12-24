# W657: podcast feed tags and show-notes spacing (24 Dec 2026)

## Why

Podcast Index restored the listing after the owner's email. The owner asked what
Podnews, the validators, Apple, Spotify and Overcast show as needing work.

Found in Chrome on 24 Dec 2026:
- **Cast Feed Validator** (Blubrry) passes every test, with notes on all 95 episodes:
  "95 episodes do not include an author tag" and "95 episodes are missing the full
  description field".
- **Spotify and Overcast** show the show notes as "…then a team or league.Read the
  full guide". The `<p>` paragraphs touch, so an app that strips tags joins the
  sentences.
- **Podbase** (earlier run) warned that `podcast:locked` was missing.
- Overcast's show page now lists the show, so the earlier "Could not download"
  failure no longer reproduces.

## Change (site/src/pages/feed/podcast.xml.ts)

- A newline between `</p><p>` in every item's notes.
- Per item: `<content:encoded>` (the same notes) and `<itunes:author>`. Adds
  `xmlns:content`.
- Channel: `<podcast:license url=".../by-nc/4.0/">cc-by-nc-4.0</podcast:license>`,
  which matches the existing `<copyright>` and the site's `rel="license"`.
- `podcast:locked` was drafted, then taken out after the commit-gate BLOCKED on it.
  The file's own comment says "whether to lock the feed is the owner's call", and the
  owner has not ruled. It is asked as an owner question.

No guid, enclosure, title, number, date or channel description changed. No
`content/` file changed.

## Verified

- Full build with the absolute npm binary: exit 0. check-links is clean, and
  check-podcast-guids says every guid and enclosure URL matches the frozen set
  (95 items).
- The built feed parses as XML. All 95 items carry `itunes:author` and
  `content:encoded`, and `podcast:license` is present, and the first
  item's notes show `</p>\n<p>`. `podcast:locked` is absent.
- check_links, check_facts, check_absolutes, check_geometry, check_secrets,
  check_counts and check-arrivals all exit 0.

## Not done here (owner decisions)

- No trailer. Spotify has picked "Positions 5 · Defender — Conversation" as the
  show's trailer by itself. A real trailer needs new audio.
- Podnews says "this feed is unavailable to browsers". The feed is served without
  `Access-Control-Allow-Origin`, so web-based players cannot load it. Fixing that is
  a CloudFront response-headers change in `infra/`, and needs a terraform apply.
- iVoox, Luminary and iHeartRadio need the owner's own accounts to submit.

## What this method could not have found

How each app renders `content:encoded` against `<description>` until it re-crawls.
Whether a re-crawl has happened, which a validator re-run after deploy can show.
