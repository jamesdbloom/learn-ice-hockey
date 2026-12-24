/** Site-wide configuration. */

export const SITE_TITLE = 'Ice Hockey — Learning to Play the Game';
/** The visible header brand and the citation's publication name. Not the tab title. */
export const SITE_SHORT_TITLE = 'Learning to Play the Game';
/**
 * The suffix of every page's `<title>` except the home page's, which is SITE_TITLE.
 *
 * It names the site the way the web app manifest, the downloads and the home page's
 * lede already do, and it carries the words people search for. "Skating — Learning to
 * Play the Game" said nothing about which game. Kept short because search results
 * truncate a title at about 60 characters: the longest document title makes 54.
 *
 * ⚠️ `<title>` ONLY. Open Graph and twitter titles stay the page's own title, because
 * a share card shows `og:site_name` beside it; the header keeps SITE_SHORT_TITLE.
 */
export const SITE_NAME = 'Learn Ice Hockey';
/*
  The meta description on every page without its own, the home page's Open Graph
  description and the article RSS channel description. Written for someone choosing
  a search result, so it says what a reader gets rather than what the site is made of.
  ⚠️ `scripts/build-og.mjs` keeps its own copy for the home page's share image.
*/
export const SITE_DESCRIPTION =
  'A free guide to learning ice hockey: where to be on the ice, how to skate, pass and shoot, how to read the play, and how five players work as one unit.';

/**
 * The podcast episodes.
 *
 * ⚠️ NOT "the audio edition", and NOT "narration". Both words matter, and they
 * fail for different reasons. "Audio edition" was REJECTED BY THE OWNER on
 * 9 September 2026 — "the audio should also stand alone on its own as a separate
 * standalone podcast, not be too strongly stated as just an audio version of the
 * site" — because it describes the episode by its relationship to this site
 * rather than by its subject. "Narration" is a different failure: it asserts a
 * verbatim reading, and the durations refute it. Measured 9 September 2026: every
 * episode runs 48-72 minutes REGARDLESS of its document's length — Rules Primer
 * is 93,153 words in 67.9 min, Reading Ice Hockey Diagrams is 4,198 words in
 * 53.4 min, against a ~150 wpm speech rate. No episode is a verbatim reading of
 * its document, so "narration", "narrated" and "read aloud" all assert something
 * false. The metadata in `scripts/build_podcast_audio.py` was corrected for the
 * same reason; keep the two in step.
 *
 * ⚠️ `.m4a`, NOT `.mp3`. The episodes are AAC-LC in MP4, which is what BOTH
 * platforms prefer — Apple: "we strongly recommend using AAC instead of MP3…
 * the MP4 format over the ADTS format"; Spotify's delivery spec: "MP4 with
 * AAC-LC". Transcoding to MP3 would be a second generation of lossy loss for
 * nothing. This constant previously said `.mp3` because the audio did not exist.
 *
 * ⚠️ THE FILES ARE NOT IN `site/dist`. They are gitignored (~1.12 GB) and
 * uploaded to the bucket out of band, which is why `.github/workflows/deploy.yml`
 * excludes `audio/*` from every sync pass — a sync with `--delete` that did not
 * would erase all 37. So `check-links.mjs` cannot resolve these hrefs against
 * the build output, and a link check that fails on `/audio/…` is telling you
 * about the deploy model, not about a broken link.
 */
// TRUE since 9 September 2026: the audio is in the bucket and was verified there.
//
// ⚠️ THE SEQUENCE THAT EARNED THIS, and it is the sequence to repeat if it is ever
// turned off and back on. `scripts/upload_podcast_audio.sh --go` put 37 episodes and
// the cover in `s3://<bucket>/audio/`, and then, against the LIVE origin:
//   HEAD              200, `audio/x-m4a`, `Accept-Ranges: bytes`
//   byte-range 0-99   206 Partial Content, `Content-Range: bytes 0-99/29265683`
//   enclosure lengths  sampled 8 of 37, every one matching `podcast.json` exactly
// ⚠️ Apple requires BOTH the HEAD and the byte-range, and nothing in this repository
// can check either — they need a real object on a real origin.
//
// ⚠️ THIS FLAG GOVERNS THE PLAYER **AND** THE DOWNLOADS AUDIO SECTION, deliberately.
// An earlier attempt disabled the player because its 404s were a misleading
// affordance, and left 46 links to the same missing files on the downloads page. One
// flag, one truth: the feature is true or absent as a unit.
export const AUDIO_ENABLED = true;

/** Where audio files are served from, relative to the site root. */
export const AUDIO_BASE = '/audio';

/**
 * Who wrote it.
 *
 * Not decoration. The content is CC BY-NC 4.0 (D4), and the BY is attribution —
 * a downstream reuser has to know who to credit, so the name belongs in the
 * page footer, the document metadata and the EPUB package alike.
 */
export const SITE_AUTHOR = 'James Bloom';
export const SITE_AUTHOR_URL = 'https://github.com/jamesdbloom';

/**
 * The podcast owner address, emitted as `<itunes:email>` in `/feed/podcast.xml`.
 *
 * ⚠️ THIS IS PUBLIC AND PERMANENT. Spotify states it plainly: "Your email will be publicly
 * available in the RSS feed. Anyone with a link to your RSS feed will see your email
 * address." The feed is already live and scrapeable, and Spotify also warns that "we can't
 * remove your podcast from third-party platforms that scrape your feed." ⚠️ SO THIS IS A
 * DEDICATED ALIAS, NOT A PERSONAL ADDRESS — the owner chose that on 10 September 2026, and
 * swapping it later does not retract the copies aggregators have already cached.
 *
 * ⚠️ IT MUST BE AN INBOX SOMEBODY READS. Spotify for Creators verifies show ownership by
 * sending to exactly this address — "This email address is pulled from your RSS feed" — so a
 * typo here does not fail a build, it fails a submission, silently, weeks later.
 *
 * ⚠️ APPLE DOES NOT NEED IT. `itunes:owner` appears nowhere in Apple's current Podcaster's
 * Guide to RSS; Apple verifies ownership with a claim token instead. This tag exists for
 * Spotify alone. Do not delete it as "unused" on Apple's account.
 */
/**
 * The podcast's own channel description — what Apple Podcasts and Spotify show
 * under the show title, and what a listener reads before subscribing.
 *
 * ⚠️ DELIBERATELY NOT `SITE_DESCRIPTION`, and the two must not be merged back.
 * `SITE_DESCRIPTION` is the site's default meta description and the article RSS
 * channel description — it describes the website and what a reader learns there.
 * This one is written in the podcast's voice
 * and set by the owner on 10 September 2026. Pointing the feed at
 * `SITE_DESCRIPTION` again would make the show sound like a by-product of a
 * website; pointing the site at this one would have the homepage announce
 * itself as a podcast. They are different products with different audiences.
 *
 * The owner approved the last two sentences on 24 Dec 2026. "Every topic now comes in two
 * formats" was false for The Basics, which is a third collection with one episode per topic.
 *
 * ⚠️ CHANGING THIS IS OUTWARD-FACING AND SLOW TO UNDO. Apple and Spotify poll
 * the feed and cache what they find; a correction can take hours to appear and
 * may need a manual refresh in Podcasts Connect.
 */
export const PODCAST_DESCRIPTION =
  'The podcast that teaches you to think the game. Learn exactly where to ' +
  'position yourself, how to make the right play, how to anticipate what ' +
  'happens next, and how to flow with your teammates as a single unit. If you ' +
  'want smarter hockey, this is where it starts. Every guide comes in two ' +
  'formats: a Conversation, with two hosts talking it through, and Playing ' +
  'principles, which sets out plainly what to do and why. Plus The Basics, ' +
  'shorter episodes for newer players or younger players.';

export const PODCAST_OWNER_EMAIL = 'podcast@learn-ice-hockey.com';

/**
 * The show's listings in podcast directories, as plain links: "Listen on …".
 *
 * ⚠️ EVERY URL HERE WAS VERIFIED, NEVER GUESSED (21 December 2026). Apple: the public
 * iTunes Search and Lookup APIs return collectionId 6810729890 with feedUrl exactly
 * `https://learn-ice-hockey.com/feed/podcast.xml`, and the page answers 200 titled with
 * the show's name. Spotify: the show already linked from /downloads/. Pocket Casts:
 * `pca.st/itunes/6810729890` redirects here, and the page carries the show's title and
 * the site's URL. A guessed directory URL would be a fabricated citation.
 *
 * ⚠️ NOT LISTED, AND NOT BECAUSE THEY ARE ABSENT: Overcast (its public page redirected an
 * automated fetch to a login) and Podcast Index (its search is script-rendered and its
 * API needs a key). Neither could be verified; add one only once it has been.
 *
 * ⚠️ Each URL should also be a row in project/verification/link_baseline.tsv, so the
 * link check notices if one dies. Plain links, no badge images: the CSP is script-src
 * 'self' and a badge is a third-party asset.
 */
export const PODCAST_LISTINGS: readonly { name: string; url: string }[] = [
  { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/us/podcast/ice-hockey-learning-to-play-the-game/id6810729890' },
  { name: 'Spotify', url: 'https://open.spotify.com/show/6efEshtC6EDwLOVGuN1lKH' },
  { name: 'Pocket Casts', url: 'https://pocketcasts.com/podcast/ice-hockey-learning-to-play-the-game/9509bbd0-94bb-013f-aeb2-0e76ff9c8f21' },
];

/**
 * Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'.
 *
 * Empty disables analytics entirely and emits no third-party script, which is
 * the default and what every local build and preview gets. It is populated
 * only by `PUBLIC_GA_ID` in the deploy workflow, so measurement is on in
 * production and nowhere else. Set that variable in the repository settings,
 * not here — hard-coding it is what broke this before.
 *
 * Note for anyone reading `docs/philosophy.md` or `docs/aws-design.md`: both
 * described the site as carrying no analytics and no third-party scripts. That
 * changed here, and those documents have been updated to match. `site-reviewer`
 * checks for off-origin requests, so expect `googletagmanager.com` and
 * `google-analytics.com` to appear once this is populated.
 *
 * Not a secret: a GA4 measurement ID is public by design and appears in the
 * page source of every site that uses one.
 */
/*
  Read from the environment, empty unless one is supplied.

  This was hard-coded to the live measurement ID, which made the paragraph
  above false: analytics fired from *every* build, not just deployed ones. A
  browser pass caught the request going out from `http://localhost:4321`, and
  all 42 built pages carried it — so every local preview polluted the property,
  and anyone cloning this public repository and running `npm run dev` sent hits
  to it. The deploy workflow supplies `PUBLIC_GA_ID`; nothing else does.
*/
export const GA_MEASUREMENT_ID = import.meta.env.PUBLIC_GA_ID ?? '';

/**
 * Google Search Console verification.
 *
 * Prefer the DNS TXT method — it verifies the whole domain, survives every
 * redeploy, and is already expressible in `infra/dns.tf`. This meta-tag fallback
 * exists for the case where DNS is inconvenient; leave it empty if the TXT
 * record is in place.
 */
export const GOOGLE_SITE_VERIFICATION = '';

/**
 * Shown in the footer of every page. Required by the legal position set out in
 * §8 of the build specification.
 */
export const NON_AFFILIATION =
  'Not affiliated with, endorsed by or connected to the NHL, IIHF, USA Hockey, Hockey Canada or any league, club or association. Rule citations are references to publicly published rulebooks.';
