# W660: show notes promise diagrams only where a guide has one, and the show description stops claiming two formats for every topic (24 Dec 2026)

## Why

Two content-reviewer passes on the trailer script found two false claims outside the
script:

1. **Show notes.** Every per-document episode said "Read the full guide, with diagrams
   and sources, at …" (`site/src/pages/feed/podcast.xml.ts`). Eight of the 41 guides have
   no diagram: no `![](diagram:…)` and no `![](drill:…)` marker. They are:
   - `foundation/core_principles`
   - `foundation/language_and_glossary`
   - `foundation/uk_rules`
   - `off-the-ice/conditioning_and_recovery`
   - `off-the-ice/equipment`
   - `off-the-ice/finding_more_ice`
   - `off-the-ice/mental_game`
   - `off-the-ice/team_play_and_culture`
2. **Show description.** `PODCAST_DESCRIPTION` (`site/src/consts.ts`) said "Every topic now
   comes in two formats". The Basics is a third collection with one episode per topic, so
   the claim is false for its 13 episodes. The owner approved the replacement on
   24 Dec 2026, answering "yes please" to: "Every guide comes in two formats … plus The
   Basics, shorter episodes for newer or younger players".

## Change

- `podcast.xml.ts`:
  - The GET route now reads the `docs` collection once.
  - A guide counts as having diagrams when its body matches `/!\[\]\((?:diagram|drill):/`.
    These are the two embed markers the corpus uses. A census of `content/` finds
    332 `diagram:` and 72 `drill:`, all 72 in `practising_on_your_own`, which renders
    72 `<figure class="diagram drill">` elements.
  - Guides with neither marker now say "with sources". Every guide has a Sources section.
  - Basics show notes never mentioned diagrams and are unchanged.
- `consts.ts`:
  - The description's two-formats sentence now says "Every guide comes in two formats: …".
  - A new last sentence: "Plus The Basics, shorter episodes for newer players or younger
    players." It matches the Basics' own wording, "suitable for newer players or younger
    players".
  - The description is ASCII-only, as llms.txt needs.
  - It feeds the channel `<description>` and `<itunes:summary>`, /podcast/ and llms.txt.

## Review

- The commit-gate's first pass BLOCKED the show-notes change. The first draft tested only
  `diagram:`, so it misclassified `practising_on_your_own` and its two episodes lost a
  true "with diagrams" claim. This record's first version repeated the miscount ("9
  guides", "36"). The test now covers both markers, and this record was rewritten after
  the rebuild.

## Verified

- Full build with the absolute npm binary: exit 0. check-podcast-guids passes (95 items).
- The built feed has 132 "with diagrams and sources" and 32 "with sources". Each episode
  carries the line twice, in `<description>` and `content:encoded`, so that is 66 and 16
  episodes. The 16 "with sources" episode links are exactly the 8 guides above.
- The new description is in `<itunes:summary>`, `dist/llms.txt` and `dist/podcast/index.html`.
- check_links, check_facts and check_secrets exit 0. No `content/` file changed.

## What this method could not have found

An embed type other than these two markers. The census counted only `![](<type>:` forms.
How Apple and Spotify cache the new description: Podcasts Connect may need a manual
refresh.
