# W664 — "This AI?" reply posted, and a check of every podcast listing (24 Dec 2026)

## The owner's words

- On the drafted reply: *"yes please post this reply"*.
- Then: *"also please check the trailor etc is all showing correctly in podcast index and spotify
  and everywhere else, please do an audit and check everything including all the recent changes"*.

## What was done

- **Spotify reply posted.** Spotify for Creators → Comments → "This AI?" (Foundation 1 · Core
  Principles — Conversation) → Reply. The text was the approved draft, word for word (372
  characters, under Spotify's 500 limit). Spotify answered "Reply published." and listed the reply
  as "In review".
- **The owner-only plan row for the reply** was removed from `OPEN_ITEMS.md`.
- **Part 0 of `PODCAST_MANUAL_STEPS.md`** now records steps 4 and 5 as checked and done, and adds
  an optional step 5a for the Podnews rebuild.

## The audit, as checked on 24 Dec 2026

| Where | What was checked | Result |
|---|---|---|
| Our feed | 96 items: one `trailer` first, 95 `full`. Trailer guid `learn-ice-hockey:trailer`, enclosure `trailer-36030b7f.m4a`, 540149 bytes, 68 s. Every item has `itunes:author`. `podcast:locked` yes, licence `cc-by-nc-4.0`. New description present. | Correct |
| Feed CORS | `Access-Control-Allow-Origin: *` on the feed | Correct |
| Site | Podcast feed listed first on the home page; `/rss.xml` titled "(page updates)"; `/podcast/` and `llms.txt` carry the new description | Correct |
| CI and deploy | Both succeeded for 034abe44 and 412be7d3 | Correct |
| Dependabot | 0 open alerts | Correct |
| Apple (iTunes lookup API) | 96 episodes; "Trailer", 68,000 ms, pointing at `trailer-36030b7f.m4a` | Correct |
| Spotify (public page) | Trailer 1 min 7 sec at the top; new description in full; show notes now spaced ("…a team or league. Read the full guide…") | Correct |
| Spotify for Creators | Podcast trailer setting shows the Trailer | Correct |
| Podcast Index | Trailer first, 96 episodes, new description | Correct |
| Podnews | Main data cached 23 Dec: old description, "This show has no trailer". The live episode list (fetched from our feed in the browser) does show the trailer. | Stale cache. Rebuilding it needs a bot-check answer, so it is left to the owner (step 5a) |
| Overcast (web page) | Old description; show notes still run together | Stale cache; refreshes by itself |

## Not checked

- The Apple Podcasts *app*. Only the lookup API and the web page header were read.
- Whether Spotify's review of the reply passes.
- iVoox, Luminary and iHeartRadio. The show is not submitted there yet; that is owner step 6.
