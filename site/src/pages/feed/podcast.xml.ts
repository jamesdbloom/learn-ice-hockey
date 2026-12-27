import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getDoc } from '../../data/nav';
import { SITE_TITLE, PODCAST_DESCRIPTION, SITE_AUTHOR, PODCAST_OWNER_EMAIL } from '../../consts';
import { feedItems, type FeedItem } from '../../lib/podcast-feed';
import { transcriptFor } from '../../lib/podcast-transcripts';
import { BASICS_LABEL, BASICS_PATH } from '../../data/podcast';
import coverData from '../../data/podcast-cover.json';
import trailer from '../../data/podcast-trailer.json';

/**
 * The PODCAST feed. Hand-rolled, like rss.xml.ts and the sitemap, so the site
 * keeps exactly one production dependency.
 *
 * ⚠️ THIS IS A SEPARATE FEED FROM `/rss.xml` AND MUST STAY ONE. `rss.xml.ts`
 * deliberately emits no `pubDate` and no `<enclosure>`, and its comment gives
 * the reasoning: the corpus "is a book, not a blog", a build-time date is a
 * claim the build cannot support, and dating it would republish every document to every
 * subscriber on every rebuild. That decision is made and reasoned. **Do not
 * "fix" rss.xml.ts by adding dates or enclosures to it.** Podcast clients need
 * both, so they get their own feed here.
 *
 * WHAT THE TWO PLATFORMS ACTUALLY REQUIRE — read from their own documentation
 * on 9 September 2026, not from memory or a blog:
 *
 *   - AUDIO FORMAT. Apple: "For RSS feeds, Apple Podcasts accepts MP3 or AAC
 *     formats", and "we strongly recommend using AAC instead of MP3… we
 *     recommend using the MP4 format over the ADTS format". Spotify's delivery
 *     specification v1.10 §4.1: "MP4 with AAC-LC". ⚠️ So NO MP3 IS EMITTED
 *     ANYWHERE. The episodes are already AAC-LC in MP4, which is what both
 *     platforms prefer, and transcoding to MP3 would be a second generation of
 *     lossy loss for nothing. It would also LOSE metadata: `stik`, `desc` and
 *     `ldes` have no ID3 equivalent.
 *   - MIME TYPE. Apple lists `audio/x-m4a` for M4A and uses it in its own
 *     sample feed. Not `audio/mp4`.
 *   - ENCLOSURE `length`. Apple requires all three enclosure attributes and
 *     fails validation without them; Spotify makes `length` optional. So it is
 *     emitted, from real measured byte sizes in `podcast.json`. ⚠️ Never
 *     estimate it.
 *   - ORDERING WITHOUT RELYING ON DATES (the pubDates are synthetic; see
 *     the pubDate note below). Apple: `itunes:type` "serial" means
 *     "episodes are intended to be consumed in sequential order… Apple Podcasts
 *     will present the oldest episodes first and display the episode numbers
 *     (required)". So `itunes:episode` carries the order for Apple. Spotify
 *     uses `itunes:order` for the same job: "If omitted the <pubDate> field will
 *     be used to generate order".
 *   - ⚠️ pubDate. Apple lists it as RECOMMENDED. Spotify's spec gives it
 *     cardinality 1..1 — MANDATORY. The two disagree, and this is the one place
 *     the podcast feed cannot keep rss.xml.ts's position outright.
 *
 * ⚠️ pubDate IS FIXED AND NEVER COMPUTED FROM THE BUILD TIME.
 * Until 16 October 2026 it was one shared constant carrying no ordering meaning.
 * The owner then chose to group the show by site section (`itunes:season`) and to
 * RE-DATE it at once, so each pubDate is now a synthetic fixed date that encodes the
 * site order — see `pubDateFor()` in src/lib/podcast-feed.ts. It is still never
 * `new Date()`, for the reason rss.xml.ts already gives: a build-time date would
 * change on every rebuild and republish every episode to every subscriber — in a
 * podcast client that means a push notification per episode.
 * **If you find yourself deriving it from the clock, stop.**
 *
 * ⚠️ GUIDs ARE NOT DERIVED FROM THE ENCLOSURE URL. Apple: a GUID must "never
 * change, even if an episode's metadata, like title or enclosure URL, do
 * change". The bitrate will very likely be revisited, which changes both the
 * file size and possibly the path — so the guid is built from the stable
 * document id, which is the one thing about an episode that does not move.
 *
 * KNOWN, MEASURED, AND NOT FIXABLE HERE: Spotify's spec says "with the
 * exception of podcast and episode descriptions, the consumer facing elements
 * should not exceed 20 characters to ensure a good fit in all Spotify clients".
 * Most of the corpus's document titles are longer than that and will truncate in
 * Spotify clients. Shortening them would break the titles the site, the EPUB and
 * the audio metadata all share, which is a worse trade.
 */

/** Escape the five XML significant characters. Real typographic punctuation is
 *  valid UTF-8 XML and is left alone — Apple forbids the named HTML entities
 *  (`&rsquo;` and friends), not the characters themselves, and asks for
 *  everything else "directly in an editor that supports UTF-8". Same function
 *  and same reasoning as rss.xml.ts. */
function xml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Escape the characters that would be read as HTML MARKUP inside a CDATA section.
 *  ⚠️ CDATA suspends XML parsing, so `xml()` above must NOT also be applied — the two are
 *  mutually exclusive and double-escaping would ship a literal `&amp;lt;p&amp;gt;` to a listener.
 *  But the podcast clients render the CDATA payload as HTML, so a `<` or `&` inside a
 *  document's own description still has to be neutralised or it becomes markup. */
function html(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** `html()` plus the quotes, for a value inside a double-quoted attribute. Kept separate so
 *  text nodes stay byte-identical: listener-visible notes are unchanged. */
function attr(value: string): string {
  return html(value).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Wrap rich text for a podcast client. ⚠️ `]]>` is the ONLY sequence that can terminate a
 *  CDATA section early, so it is the one thing that must be broken up. */
function cdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, ']]&gt;')}]]>`;
}

// ⚠️ The pubDate constant and the ordering now live in src/lib/podcast-feed.ts.

/**
 * The show's Podcasting 2.0 identity (`<podcast:guid>`), which directories such as Podcast
 * Index use to recognise the show if its feed ever moves.
 *
 * The namespace's own docs (docs/tags/guid.md, read 7 December 2026) define it as a UUIDv5 of
 * the feed URL "with the protocol scheme and trailing slashes stripped off", in the namespace
 * ead4c236-bf58-58c6-a2c6-a6b28d128cb6. Computed over `learn-ice-hockey.com/feed/podcast.xml`;
 * the same computation reproduces both worked examples on that page.
 *
 * ⚠️ HARD-CODED, NEVER DERIVED FROM `site` OR THE REQUEST. Its whole job is to stay the same
 * when the feed URL changes. Recomputing it from a new domain would announce a different show.
 *
 * `<podcast:transcript>` is emitted ONLY for an episode whose audio is proven to have been
 * rendered from the published text — see src/lib/podcast-transcripts.ts for the proof and for
 * why every other episode has none. A document page is never a transcript.
 *
 * `<podcast:locked>yes`: the owner's decision, 24 Dec 2026. It stops another podcast host
 * importing this feed and claiming the show. ⚠️ BEFORE MOVING TO A HOST, set it to "no" and
 * deploy, or the new host's import will refuse the feed.
 */
const PODCAST_GUID = '0d8a4938-4722-5347-b02f-c95436abdc55';

/**
 * ⚠️ THE LINK BACK TO THE SITE MUST BE AN ANCHOR, NOT A BARE URL.
 * Read from both platforms' own documentation on 10 September 2026:
 *   - Apple, A Podcaster's Guide to RSS: episode `<description>` accepts "some HTML
 *     (`<p>`, `<ol>`, `<ul>`, `<li>`, `<a>`) **if wrapped in the `<CDATA>` tag**", and
 *     "enclose all portions of your XML that contain embedded HTML in a CDATA section to
 *     prevent formatting issues, and **to ensure proper link functionality**."
 *   - Spotify, Formatting your show notes: `<a href>` is supported, and
 *     ⚠️ "**We only support https links (not http)**."
 * ⚠️ THIS PREVIOUSLY EMITTED PLAIN TEXT — "Full text at {url}" — and NEITHER PLATFORM
 *     DOCUMENTS AUTO-LINKIFYING A BARE URL. It was almost certainly not clickable.
 * ⚠️ Apple's "timed links" feature is NOT an alternative: it is scoped to links to Apple
 *     services (Books, Music, Maps, News, TV, Shazam), never to an arbitrary website.
 */

export const GET: APIRoute = async ({ site }) => {
  // Which guides actually contain a diagram, through either embed marker: `diagram:` or
  // `drill:` (practising_on_your_own has only drills, and they render as diagram figures).
  // Some guides have neither, so the show notes promise "diagrams" only where there is one.
  const DIAGRAM_MARKER = /!\[\]\((?:diagram|drill):/;
  const withDiagrams = new Set(
    (await getCollection('docs')).filter((d) => DIAGRAM_MARKER.test(d.body ?? '')).map((d) => d.id),
  );
  const origin = (site ?? new URL('http://localhost/')).origin;
  // ⚠️ THE COVER URL CARRIES A CONTENT HASH, AND IT MUST NEVER BE REPLACED IN PLACE.
  //
  // Two caches sit between this feed and a listener's eyes, and an invalidation only
  // clears the first.
  //   1. CloudFront. `.github/workflows/deploy.yml` excludes `audio/*` from BOTH sync
  //      passes and only pass 2's log feeds the invalidation, so NOTHING under /audio/
  //      is ever invalidated by a deploy. Measured 10 September 2026: after the cover
  //      object was replaced, the edge served the OLD bytes with `Age: 71651` against
  //      its own `max-age=3600` — twenty hours past its stated TTL.
  //   2. ⚠️ APPLE, and this is the one that matters. Apple caches show artwork against
  //      the URL it fetched it from. A cover replaced in place can keep showing the old
  //      image in the directory after the origin is correct, and unpicking that once a
  //      show is LISTED is slow.
  //
  // So a new cover is a NEW URL. `scripts/build_podcast_cover.py` hashes the PNG it
  // writes and emits the served name into `site/src/data/podcast-cover.json`; this feed
  // and `scripts/upload_podcast_audio.sh` both read that one file, so the three cannot
  // drift. ⚠️ DO NOT hardcode `cover.png` back into this line to "simplify" it.
  const cover = `${origin}/audio/${coverData.file}`;

  /** The page an item links to, and its show notes. A per-document episode: its
   *  document's own description and page, exactly as before. A Basics episode: the
   *  series line the owner approved (20 Oct 2026), its source pages to go deeper, and
   *  /the-basics/. */
  const pageAndNotes = (it: FeedItem): { page: string; notes: string } => {
    if (it.episode) {
      const doc = getDoc(it.episode.doc_id);
      const page = `${origin}${doc.href}`;
      return {
        page,
        notes:
          `<p>${html(doc.description)}</p>` +
          // ⚠️ "The full guide", never "the full text" or "transcript": no episode is a
          // reading of its page (see PODCAST_DESCRIPTION in consts.ts), so the page is where
          // a listener goes deeper, not a written copy of what they heard.
          `<p>Read the full guide, with ${withDiagrams.has(it.episode.doc_id) ? 'diagrams and sources' : 'sources'}, at ` +
          `<a href="${attr(page)}">${html(page.replace(/^https?:\/\//, ''))}</a></p>`,
      };
    }
    const ep = it.basics!;
    const page = `${origin}${BASICS_PATH}`;
    const deeper = ep.sources
      .map((id) => getDoc(id))
      .map((d) => `<a href="${attr(`${origin}${d.href}`)}">${html(d.title)}</a>`)
      .join(', ');
    return {
      page,
      notes:
        `<p>${html(`${ep.title}: a short episode from ${BASICS_LABEL}, suitable for newer players or younger players.`)}</p>` +
        `<p>To go deeper: ${deeper}</p>` +
        `<p>Every episode of ${html(BASICS_LABEL)} at ` +
        `<a href="${attr(page)}">${html(page.replace(/^https?:\/\//, ''))}</a></p>`,
    };
  };

  const items = feedItems()
    .map((it) => {
      const ep = it.media;
      // A newline between paragraphs: Spotify and Overcast strip the tags and show
      // "...league.Read the full guide" when the paragraphs touch.
      const { page, notes: rawNotes } = pageAndNotes(it);
      const notes = rawNotes.replace(/<\/p><p>/g, '</p>\n<p>');
      const transcript = transcriptFor(it.guid, ep.audio);
      return [
        '    <item>',
        `      <title>${xml(it.title)}</title>`,
        // Stable for the life of the episode — see guidFor() in src/data/podcast.ts.
        // An episode may pin its guid explicitly. A guid derived from doc_id changes
        // when a document is renamed, and a changed guid makes every podcast client
        // drop the old episode and re-download it as new — subscribers lose their
        // place on something already published. `foundation/rink_map_and_glossary`
        // became `foundation/rink_map`; the pinned guid keeps the published identity.
        // site/scripts/check-podcast-guids.mjs asserts the built set never moves.
        `      <guid isPermaLink="false">${xml(it.guid)}</guid>`,
        `      <link>${xml(page)}</link>`,
        `      <description>${cdata(notes)}</description>`,
        // The full-description field. Cast Feed Validator asks for it on every item,
        // and some apps show only this one. Same notes as <description>.
        `      <content:encoded>${cdata(notes)}</content:encoded>`,
        `      <itunes:author>${xml(SITE_AUTHOR)}</itunes:author>`,
        `      <itunes:title>${xml(it.itunesTitle)}</itunes:title>`,
        `      <itunes:season>${it.season}</itunes:season>`,
        `      <itunes:episode>${it.episodeNumber}</itunes:episode>`,
        // Spotify-only; Apple ignores it.
        `      <itunes:order>${it.order}</itunes:order>`,
        '      <itunes:episodeType>full</itunes:episodeType>',
        // Apple and Spotify both accept a bare integer of seconds and both
        // prefer or permit it, so that is the intersection.
        `      <itunes:duration>${Math.round(ep.duration_s)}</itunes:duration>`,
        '      <itunes:explicit>false</itunes:explicit>',
        `      <pubDate>${it.pubDate}</pubDate>`,
        `      <enclosure url="${xml(`${origin}${ep.audio}`)}" length="${ep.bytes}" type="audio/x-m4a" />`,
        ...(transcript
          ? [
              `      <podcast:transcript url="${xml(`${origin}${transcript.path}`)}" type="${transcript.type}" language="${transcript.language}" />`,
            ]
          : []),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  // The show's trailer (owner, 24 Dec 2026): one item, first, outside the three
  // collections. episodeType "trailer" with no season, so Apple shows it as the
  // show-level trailer; no itunes:order, so Spotify's episode order is unchanged.
  // check-podcast-guids.mjs checks it separately from the episodes.
  const trailerNotes =
    `<p>${xml(trailer.summary)}</p>\n` +
    `<p>The written guides, with their sources, are at <a href="${xml(`${origin}/`)}">learn-ice-hockey.com</a>.</p>`;
  const trailerItem = [
    '    <item>',
    `      <title>${xml(trailer.title)}</title>`,
    `      <guid isPermaLink="false">${xml(trailer.guid)}</guid>`,
    `      <link>${xml(`${origin}/podcast/`)}</link>`,
    `      <description>${cdata(trailerNotes)}</description>`,
    `      <content:encoded>${cdata(trailerNotes)}</content:encoded>`,
    `      <itunes:author>${xml(SITE_AUTHOR)}</itunes:author>`,
    `      <itunes:title>${xml(trailer.itunes_title)}</itunes:title>`,
    '      <itunes:episodeType>trailer</itunes:episodeType>',
    `      <itunes:duration>${Math.round(trailer.duration_s)}</itunes:duration>`,
    '      <itunes:explicit>false</itunes:explicit>',
    `      <pubDate>${trailer.pubDate}</pubDate>`,
    `      <enclosure url="${xml(`${origin}${trailer.audio}`)}" length="${trailer.bytes}" type="audio/x-m4a" />`,
    '    </item>',
  ].join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:podcast="https://podcastindex.org/namespace/1.0" version="2.0">
  <channel>
    <title>${xml(SITE_TITLE)}</title>
    <link>${origin}/</link>
    <description>${xml(PODCAST_DESCRIPTION)}</description>
    <language>en-GB</language>
    <copyright>${xml(`© 2026 ${SITE_AUTHOR}. Licensed CC BY-NC 4.0.`)}</copyright>
    <itunes:author>${xml(SITE_AUTHOR)}</itunes:author>
    <itunes:summary>${xml(PODCAST_DESCRIPTION)}</itunes:summary>
    <itunes:type>serial</itunes:type>
    <itunes:explicit>false</itunes:explicit>
    <itunes:image href="${xml(cover)}" />
    <itunes:category text="Sports">
      <itunes:category text="Hockey" />
    </itunes:category>
    <itunes:owner>
      <itunes:name>${xml(SITE_AUTHOR)}</itunes:name>
      <itunes:email>${xml(PODCAST_OWNER_EMAIL)}</itunes:email>
    </itunes:owner>
    <image>
      <url>${xml(cover)}</url>
      <title>${xml(SITE_TITLE)}</title>
      <link>${origin}/</link>
    </image>
    <atom:link href="${origin}/feed/podcast.xml" rel="self" type="application/rss+xml" />
    <podcast:guid>${PODCAST_GUID}</podcast:guid>
    <podcast:locked owner="${xml(PODCAST_OWNER_EMAIL)}">yes</podcast:locked>
    <podcast:license url="https://creativecommons.org/licenses/by-nc/4.0/">cc-by-nc-4.0</podcast:license>
${trailerItem}
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
