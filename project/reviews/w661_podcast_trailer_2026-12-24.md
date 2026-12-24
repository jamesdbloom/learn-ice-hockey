# W661: the podcast gets a trailer (24 Dec 2026)

## Why

Podnews reported that the show has no trailer marked in its feed. Because of that,
Spotify had picked "Positions 5 · Defender — Conversation" as the trailer by itself. The
owner asked for a trailer to be scripted, synthesised and published. They chose one
voice, the Basics coach, after reading the script.

## What shipped

- **Script:** `podcast_style_b/trailer.md`, third draft, 99 seconds, one voice.
  It describes the show and teaches nothing.
- **Reviews of the script:** two content-reviewer passes. The first found:
  - M1: the web address read without its dashes names a different host;
  - M2: "two formats" is not true of The Basics;
  - M3: a misleading contrast between the formats;
  - M4: "diagrams" is false for some guides.

  The second pass found the feed's own channel description and show notes made the same
  M2 and M4 errors. Those were fixed in W660 (`43d21c33`). It also raised seven minors,
  all applied: colon lists that sounded complete, the closing line, "help one learn",
  the web address missing from the close, and an unaudited promise that "the guides say
  so". Its "Every episode is built on…" nit was left as it is.
- **Audio:**
  - ElevenLabs `eleven_v4`, voice `L0Dsvb3SLTyegXwtm47J`, `mp3_44100_192`. That voice is
    the Basics coach (commit `595ce4ad`).
  - The account refused `pcm_44100` (Pro tier only). The owner moved to the Creator tier
    rather than Pro.
  - Three runs, billed 946, 945 and 928 credits. The first read "Hockey I Q" as "Hockey one Q",
    measured with whisper-cli. The script now says "Hockey IQ"; a 30-credit test of that
    spelling transcribed correctly.
  - The commit-gate's first pass BLOCKED: "or you help someone learn" (added when a review minor flagged "help one learn") put back the helper/parent audience the owner removed from The Basics on 20 Oct 2026. The owner ruled on 24 Dec 2026 to cut it (option b), and the trailer was re-recorded. That third run is what shipped.
  - The shipped render's whisper transcript matches the script in full, and the address
    is transcribed as "learn-ice-hockey.com".
  - Loudness is −18.8 LUFS integrated on the MP3 master, against −18.6 for a Basics episode.
  - Encoded once to AAC 64k mono 44.1 kHz with the episodes' metadata tags:
    `podcasts_principles/trailer/trailer-19582062.m4a`, 788,625 bytes, 98.96 s.
  - The MP3 master and the script are backed up outside the repository.
- **Upload:** `s3://<bucket>/audio/trailer-19582062.m4a`, uploaded with the same
  content-type and immutable cache-control as the episodes. Checked live:
  - HEAD returns 200 with the matching Content-Length;
  - a range request returns 206;
  - the served bytes hash to `19582062`.
  The superseded first upload, `/audio/trailer-b8e80307.m4a`, was never in a deployed feed and is left in the bucket, as superseded episode audio is.
  The audio went up before the feed change, as `upload_podcast_audio.sh` orders it.
- **Feed** (`site/src/pages/feed/podcast.xml.ts`, new `site/src/data/podcast-trailer.json`):
  - one item, rendered first;
  - `itunes:episodeType` is `trailer`, with no season, episode number or `itunes:order`,
    so episode numbering and Spotify's order are unchanged;
  - guid `learn-ice-hockey:trailer`, written once;
  - pubDate 24 Dec 2026, link /podcast/;
  - the show notes promise sources and no diagrams;
  - no transcript, because `podcast-transcripts.ts` requires a chunk-cache proof chain
    this render does not keep in that form.
- **Checker** (`site/scripts/check-podcast-guids.mjs`): trailer items are split out before
  every episode check. The checker now requires:
  - exactly one trailer item;
  - the fixed guid;
  - an enclosure equal to the data file's;
  - the trailer to be the first item;
  - no season, episode number or order on it;
  - the audio at `/audio/trailer-<sha8>.m4a`.

## Verified

- A full build with the absolute npm binary exits 0. The feed has 96 items: the trailer
  plus the 95 episodes, unchanged. check-podcast-guids passes.
- Negative tests on a copy of the built feed:
  - a second trailer item fails ("the feed has 2 trailer items");
  - a season on the trailer fails.
- check_links, check_facts and check_secrets exit 0. No `content/` file changed.

## What this method could not have found

- How Apple and Spotify present a show-level trailer with no season in a serial show.
  The tags follow Apple's documented form, but no app has read this feed yet.
- Whether the voice sounds right to a human ear. The checks were by machine: transcript
  and loudness.
- Whether Spotify will adopt the marked trailer without the owner choosing it in Spotify
  for Creators.

## After the commit (24 Dec 2026)

- **Feed CORS (W659) applied.** The owner asked the coordinator to run Terraform.
  - `terraform plan` showed 1 to add (the `feed_cors` headers policy) and 4 to change, 0 to
    destroy.
  - The distribution change is a `/feed/*` behaviour inserted first. The existing behaviours
    shift down one place with their own settings.
  - The IAM and bucket policies showed only because their data sources re-read the
    distribution ARN, which is unchanged.
  - The saved plan was applied, and a fresh `plan -detailed-exitcode` then reports no
    differences.
  - Live checks:
    - the feed returns `Access-Control-Allow-Origin: *` with HSTS, CSP and nosniff
      unchanged;
    - `www` still 301s to the bare domain;
    - ordinary pages carry no CORS header.
- **Checker summary line** now prints the trailer count rather than present/ABSENT, which
  misreported two trailers as absent.

