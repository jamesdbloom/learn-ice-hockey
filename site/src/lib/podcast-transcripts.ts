/**
 * Published transcripts for podcast episodes, and ONLY for episodes whose audio is PROVEN
 * to have been rendered from the exact text published here.
 *
 * ⚠️ A TRANSCRIPT THAT DIFFERS FROM THE AUDIO IS A DEFECT, NOT A FEATURE. A listener who
 * reads one is told it is what they heard. So the bar is not "a script exists" — it is a
 * per-episode proof that this text is what the TTS engine was sent for these audio bytes.
 *
 * WHY MOST EPISODES HAVE NONE (measured 21 December 2026):
 *   - Conversation (NotebookLM). There is no script: NotebookLM writes its own dialogue
 *     from the source bundle. W649 (project/reviews/w649_search_and_podcast_visibility_2026-12-07.md)
 *     refuted a transcript for these and that still holds.
 *   - Playing principles, every episode but one. Each was synthesised by
 *     `scripts/synthesize_style_b.py --dialogue` from `podcast_style_b/detailed/v2/<stem>.md`,
 *     but the chunk cache that ties the audio to the text (`<master>.wav.chunks/d<NNN>_<key>`,
 *     where <key> is a sha256 over the exact text and voice of each request) was not kept.
 *     A script that LOOKS like the source is not proof — several were edited and
 *     re-recorded on 26 October — so they get no transcript.
 *   - The Basics. Same reason: no cache survives for the 26 October renders.
 *
 * THE PROOF FOR AN ENTRY BELOW, and the bar for adding one:
 *   1. Run `synthesize_style_b.py`'s own `extract_body` / `parse_dialogue` /
 *      `split_dialogue` / `dialogue_chunk_hash` over THE TRANSCRIPT FILE ITSELF, with the
 *      voice map and format the episode was rendered with. Every derived chunk key must be
 *      present in the master's `.wav.chunks/` cache.
 *   2. The concatenated PCM of those cached chunks must be byte-identical to the master WAV's
 *      PCM (stitch is a lossless concatenation).
 *   3. That master's sha256 must be the `master_sha256` recorded in
 *      `podcasts_principles/manifest.json` for the published `.m4a`, and the live enclosure's
 *      Content-Length must equal the feed's `length`.
 *   What this does NOT prove: that the engine spoke every word it was sent. A TTS engine can
 *   drop or slur a word; only an ear (or ASR) can see that. The transcript is the exact text
 *   the audio was rendered from, with the speaker labels the engine received as voice
 *   assignments (they are not spoken).
 *
 * ⚠️ AN ENTRY IS PINNED TO ITS AUDIO PATH, AND THE AUDIO PATH CARRIES THE ENCODED FILE'S HASH.
 * A remake writes a new `<doc_id>-<sha8>.m4a`; the feed then THROWS below rather than attach a
 * transcript to audio nobody proved it against. Re-prove and add a new entry (a new file, a new
 * URL), or delete the entry. Never edit a transcript file in place: its sha256 is pinned too.
 *
 * ⚠️ The files live in `src/data/transcripts/`, not `public/`, so the feed and the route that
 * serves them (`src/pages/transcripts/[...slug].txt.ts`) read the same bytes. They are served
 * as `.txt`: CloudFront sends no `X-Robots-Tag` and a `.txt` file cannot carry a robots meta
 * tag, so they cannot be marked noindex from this repository. They are linked from nowhere but
 * the feed.
 */

import { createHash } from 'node:crypto';

/** Every transcript file, as raw text, keyed by its path relative to this module. */
const FILES = import.meta.glob('../data/transcripts/**/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

interface ProvenTranscript {
  /** The feed item's guid. Never changes; this is what the entry is keyed by. */
  guid: string;
  /** The enclosure path the proof was made against. A different path is different audio. */
  audio: string;
  /** Path under `src/data/transcripts/`, without `.txt`. Also the served path under /transcripts/. */
  slug: string;
  /** sha256 of the file's bytes as proven. */
  sha256: string;
}

const PROVEN: readonly ProvenTranscript[] = [
  {
    // Proven 21 December 2026 from `podcast_style_b/detailed/v2/practising_on_your_own.md` at
    // HEAD 19159f82 (identical to the working tree): all 29 dialogue chunk keys (format
    // wav_44100, COACH=oQV06a7Gn8pbCJh5DXcO, PLAYER=lUTamkMw7gOzZbFIwmq4, eleven_v4,
    // stability 0.30, similarity 0.50) re-derived FROM THIS FILE are present in
    // `podcast_style_b/practising_on_your_own.wav.chunks/`, their joined PCM is identical to
    // the master's, the master's sha256 734f3697… is the manifest's `master_sha256` for
    // practising_on_your_own-fd6928a6.m4a, and the live enclosure is 29,706,949 bytes.
    guid: 'learn-ice-hockey:principles:off-the-ice/practising_on_your_own',
    audio: '/audio/principles/off-the-ice/practising_on_your_own-fd6928a6.m4a',
    slug: 'principles/off-the-ice/practising_on_your_own-fd6928a6',
    sha256: 'b2d0747c1e586d3835d7d153e3cc42efe4c9d6bb8b16d1843af6fc5293428703',
  },
];

const fileFor = (slug: string): string | undefined => FILES[`../data/transcripts/${slug}.txt`];

// Fail the build on any drift between the pinned list and the files on disk.
{
  const pinned = new Set(PROVEN.map((t) => `../data/transcripts/${t.slug}.txt`));
  for (const key of Object.keys(FILES)) {
    if (!pinned.has(key)) {
      throw new Error(`podcast-transcripts: ${key} has no PROVEN entry; an unproven transcript is never served`);
    }
  }
  const guids = new Set<string>();
  for (const t of PROVEN) {
    if (guids.has(t.guid)) throw new Error(`podcast-transcripts: two transcripts for ${t.guid}`);
    guids.add(t.guid);
    const text = fileFor(t.slug);
    if (text === undefined) throw new Error(`podcast-transcripts: no file for ${t.slug}`);
    const got = createHash('sha256').update(text, 'utf8').digest('hex');
    if (got !== t.sha256) {
      throw new Error(
        `podcast-transcripts: ${t.slug}.txt has sha256 ${got}, not the proven ${t.sha256}. ` +
          `A transcript is never edited in place; re-prove it against the audio.`,
      );
    }
  }
}

export interface Transcript {
  /** Site-relative path, e.g. /transcripts/principles/…-fd6928a6.txt */
  path: string;
  type: 'text/plain';
  language: 'en-GB';
}

/**
 * The transcript for one feed item, or undefined. Throws if the item has a proven
 * transcript but its enclosure is no longer the audio it was proven against.
 */
export function transcriptFor(guid: string, audio: string): Transcript | undefined {
  const t = PROVEN.find((x) => x.guid === guid);
  if (!t) return undefined;
  if (t.audio !== audio) {
    throw new Error(
      `podcast-transcripts: ${guid} now encloses ${audio}, but its transcript was proven against ` +
        `${t.audio}. Re-prove the transcript against the new audio (new file, new entry) or remove the entry.`,
    );
  }
  return { path: `/transcripts/${t.slug}.txt`, type: 'text/plain', language: 'en-GB' };
}

/** For the route that serves the files. */
export function transcriptFiles(): { slug: string; text: string }[] {
  return PROVEN.map((t) => ({ slug: t.slug, text: fileFor(t.slug)! }));
}
