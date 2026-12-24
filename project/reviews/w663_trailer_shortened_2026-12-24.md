# W663 — Trailer shortened (24 Dec 2026)

**Owner, 24 Dec 2026:** *"the trailer sounds good, it is a little long"*, then, offered two cuts
(the season-by-season tour as one sentence; drop the first of two spoken web addresses):
*"lets do both to make it shorter and more impactful"*.

## What changed
- `podcast_style_b/trailer.md`: the seven-sentence tour of the series became *"The episodes run in
  order: from Getting Started and the rink itself, through every position, to systems, technique,
  reading the game, and the work you do off the ice."* The middle line became *"Every episode is built
  on a written guide, with its sources."* — the web address is now spoken once, at the end. Header
  updated: published file, length, and the facts list (the per-episode facts the old tour relied on
  no longer apply; the new sentence names series loosely and no episode).
- Re-synthesised in the same voice and format (ElevenLabs, `mp3_44100_192`, Creator tier), billed
  643 credits. Encoded to AAC 64k mono 44.1 kHz with the same tags. Uploaded as
  `/audio/trailer-36030b7f.m4a`: HEAD 200, Content-Length 540149, matching the local file.
  The master, script and m4a are backed up outside the repository (`trailer_2026-12-24/v3`).
- `site/src/data/podcast-trailer.json`: audio, bytes 540149, duration 67.68 s. Same guid, so it
  stays the same feed item. The old file `trailer-19582062.m4a` stays in the bucket for apps that
  cached the old enclosure.
- Plans: owner steps 2–4 marked done (listened; Apple refresh and Spotify trailer setting done by
  the coordinator in Chrome); the Spotify trailer row removed from `OPEN_ITEMS.md`.

## Checks
- Whisper transcript (whole file, then the last 13 s separately, because the whole-file pass dropped
  the closing line) matches the script word for word; the address is heard as "learn-ice-hockey.com".
- Loudness −18.7 LUFS (old trailer −18.8; Basics −18.6). Length 1 min 8 s, down from 1 min 39 s.
- Build exit 0; `check-podcast-guids`: 1 trailer item, 95 episodes, every frozen guid and enclosure
  unchanged. Built feed: trailer enclosure `trailer-36030b7f.m4a`, length 540149, duration 68.
- Series facts: "the rink itself" is Foundation (`foundation/rink_map`), "every position" is the
  Positions season, "reading the game" is Hockey IQ, "off the ice" is Off the Ice.

## What this could not have found
Whether Spotify and Apple replace the audio of an existing guid promptly. Some apps keep a cached
enclosure; the old file is left live so those still play.

## Gate
The first commit-gate BLOCKED on one stale header sentence in `trailer.md`: it still described the
third draft's "Hockey IQ" speech-to-text fix, and this draft no longer says "Hockey IQ". The sentence
now records this draft's own check. On the gate's advice the header also discloses that "built on a
written guide" is singular for brevity, although 6 of the 13 Basics episodes draw on two or three
guides. No audio changed.
