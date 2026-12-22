# W655: podcast feed listed first, page feed renamed (22 Dec 2026)

## Why

Overcast ("Could not download the podcast feed") and Podcast Index (feed 8032668,
"already exists but unable to get data") both fail to read the show. External checks
found no fault in the feed itself: Podbase passes every test, SSL Labs rates the
site A+, and a fetch from outside the owner's network gets the full feed.

One real ambiguity was found. Every page's head listed two `application/rss+xml`
alternates. `/rss.xml` came first, holds page updates and no audio, and had the same
channel title as the podcast: "Ice Hockey — Learning to Play the Game". A client
given the site address rather than the feed address takes the first alternate.
This is a candidate cause, not a confirmed one. The owner has emailed Podcast
Index about it.

## Change

- `site/src/components/BaseHead.astro`: the podcast alternate now comes first (still
  gated on `AUDIO_ENABLED`). The page-feed alternate is titled "… (page updates)".
- `site/src/pages/rss.xml.ts`: the channel `<title>` of `/rss.xml` is now
  "… (page updates)". The podcast feed's title is unchanged, so Apple and Spotify
  listings are unaffected.

No `content/` file changed.

## Verified

- Build with the absolute npm binary: exit 0, check-links clean.
- `dist/index.html` lists `/feed/podcast.xml` first, then `/rss.xml` "(page updates)".
- `dist/rss.xml` title is "… (page updates)". `dist/feed/podcast.xml` title is unchanged.
- check_links, check_facts, check_absolutes, check_geometry, check_secrets,
  check_counts and check-arrivals all exit 0.

## What this method could not have found

Whether either service's failure has anything to do with this. Both fetch on their
own servers, and neither says why. Only their answer, or CDN access logs (off by
default, `enable_logging`), can settle it.
