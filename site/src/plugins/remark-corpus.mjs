/**
 * remark-corpus — the corpus-specific markdown transforms.
 *
 * The documents in ../content are plain markdown written to a house style
 * (see project/content_style_guide.md). This plugin turns that style into
 * semantic structure the site can render properly:
 *
 *   1. Strips the leading H1 (the layout renders the title itself).
 *   2. Turns the opening `> **Rule set:** / **Related:**` blockquote into a
 *      document-header component, with the related links as chips.
 *   3. Reclassifies every other blockquote as a callout — `> **⚠️ …**` blocks
 *      carry rule-set warnings that change what a reader does, so they get
 *      their own treatment rather than generic quote styling.
 *   4. Splits the untitled footer into a collapsed `<details>` of sources and
 *      a visible verification-notes block.
 *   5. Wraps an explicit `## Notes on verification` section in the same
 *      verification-notes styling, keeping its heading (and its anchor).
 *   6. Rewrites relative `*.md` cross-links to site URLs, preserving anchors.
 */

import { readFileSync } from 'node:fs';
import { SKIP, visit } from 'unist-util-visit';
import { fromMarkdown } from 'mdast-util-from-markdown';

const WARNING_RE = /^\s*(⚠|❗|🚫)/u;
// The same glyphs where they *end* a text run — `… is not yours. ⚠️ **…**` — which
// is how most of the corpus's warnings are actually written. The variation
// selector is part of ⚠️ and must be swallowed with it, or it is left behind
// outside the wrapper and renders as a stray box.
const WARNING_TAIL_RE = /(⚠|❗|🚫)\uFE0F?\s*$/u;
// Shape (c): the glyph, a few words of ordinary text, then the strong run —
// `⚠️ Under **USA Hockey Rule 630(d)** the only limb that reaches …`.
// It is a rare shape — a handful of spans corpus-wide, not a class — and every
// one of them previously rendered as plain black prose because of the
// intervening word, some paragraphs away from an identical warning that got the
// full treatment. Side by side the difference is unmistakable.
// ⚠️ No count is written here on purpose. It moves whenever anyone writes a
// warning, and a figure in a comment goes stale silently. Re-derive it instead:
// every `.warn-inline` in dist/ whose text between the glyph and its first
// `<strong>` is non-empty is a shape (c) match.
// ⚠️ The comment here used to give a count, and used to offer as its second
// example "this is this document's reading rather than something the book
// states". That example is systems/forechecking_systems.md, and shape (c) does
// not and cannot match it — its strong run PRECEDES the glyph, so there is no
// strong run after the glyph to bound a wrapper. It was counted here and was
// never covered here. See the rejected fourth shape below.
//
// ⚠️ AND THE SHAPE DOES NOT DECIDE WHERE THE WARNING IS. The wrapper ends at the
// close of the strong run, so where the strong run is the CITATION rather than
// the caution — `⚠️ Under **USA Hockey Rule 630(d)** the only limb that reaches
// a forechecker at all …` — the colour lands on a rule number and the operative
// instruction after it stays plain black. On a browser pass on 31 August 2026
// that was all but one of the shape (c) spans in the corpus — the failure is the
// NORM for this shape, not an outlier. It is arguably worse than leaving the
// sentence unmarked, because it spends the emphasis on the part a reader does
// not have to act on, in a corpus whose whole reason for colouring warnings is
// that the instruction should not read as ordinary prose.
// This plugin cannot fix it: which half of a sentence is the caution is a
// question about the sentence, not about its markup. Three were repaired in
// content by moving the bold off the citation and onto the caution and leaving
// the citation in place unbolded (systems/breakouts.md ×2,
// systems/game_management.md). At least one was outstanding when they were —
// foundation/rules_primer.md, `⚠️ Under **Hockey Canada Rule 6.11(b)(ii)**` —
// and that one is now REPAIRED: re-derived on 24 September 2026 by extracting
// every glyph-to-citation pairing in that document's body. Seven matched a
// citation-shaped opening and ALL SEVEN continue into a claim, so none is the
// defect this comment describes. The 6.11(b)(ii) citation now carries no glyph;
// its paragraph's marker precedes a strong run that completes a claim.
// ⚠️ THIS SENTENCE WILL GO STALE THE SAME WAY THE ONE IT REPLACES DID, AND
// NAMING A FILE IS WHAT MAKES IT STALE. A comment cannot watch a corpus. So:
// re-derive, and READ each hit — a strong run that completes a claim rather
// than naming a rule is correct as it stands and must not be swept.
// ⚠️ So when writing a warning: put the bold on what the reader must DO, and
// leave the rule number plain. Never drop the citation to make room.
//
// ⚠️ The comment below used to argue this case was unmarkable because "marking
// those would mean guessing where the warning ends". That reasoning does not
// survive contact with shape (b), which ALREADY ends its wrapper at the close of
// the strong run. Extending to (c) guesses nothing new — it ends in the same
// place. What it must not do is span a sentence boundary, hence the exclusion
// of terminal punctuation and the length bound: a warning that has already
// finished a sentence before reaching the bold run is a different sentence.
// ⚠️ The exclusion is `\.\s` and not a bare `.` — RULE NUMBERS CONTAIN FULL
// STOPS. A first version excluded any period and silently failed on
// `⚠️ 76.7 carries the same escalation and **no such carve-out**`, which is
// exactly the kind of sentence this shape exists to catch.
const WARNING_NEAR_RE = /(⚠|❗|🚫)\uFE0F?\s*(?:(?!\.\s)[^!?;:—\n]){0,48}$/u;
// `**2. ⚠️ …**` — a warning in a hand-numbered list carries the ordinal inside
// the bold run, so the glyph does not open it. It is still a warning, and the
// one in rules_primer.md's faceoff-violation list went unmarked for exactly
// that reason.
const WARNING_LEAD_RE = /^\s*(\d+[.)]\s*)?(⚠|❗|🚫)/u;
const VERIFY_RE = /^\s*(verification note|note on|methodology note)/i;
// ⚠️ A trailer paragraph that is NOT matched here is filed as a *source*, which both
// HIDES it inside the collapsed <details> and REORDERS it ahead of the visible notes.
// That buried six documents' ⚠️ safety notes and left `faceoffs.md`'s visible note
// pointing at an "edition note that follows it" which the reorder had moved above it,
// inside the closed box. Leads must therefore be listed here BEFORE they are used in
// content — and the optional warning glyph matters, because these paragraphs open
// `⚠️ **Edition note — …`, where the glyph stops the bold run from starting the line.
//
// ⚠️ IT HAPPENED AGAIN, and the leads below from `not verified` to `scope of` are the
// repair. Twenty-three trailer nodes across nineteen documents were filing as sources
// on 1 September 2026 — every one of them a disclosure of what is NOT established.
// The worst was technique/skating.md, whose body says "See the verification note at
// the foot of this document" TWICE while that note sat inside a closed <details>
// labelled "Sources". A reader hunting a verification note has no reason to open a box
// labelled Sources, and a listener never reaches it at all.
//
// ⚠️ THE MISSES WERE ALL NEAR-MISSES OF LEADS ALREADY HERE, which is why "add the lead
// when you write it" keeps failing: the list had `unverified` but not `not verified`
// (skating.md, offensive_zone_play.md); `could not be verified` but not `could not
// verify` (team_play_and_culture.md). The rest were whole families nobody had thought
// of — `Limitations worth knowing:`, `Limits and caveats:`, `Caveats and known gaps:`,
// `Not measured:`, `Not established:`, `Scope note on …`.
//
// ⚠️ WHAT MUST NOT BE ADDED. The corpus's source lines are `Topic label: [citation]…`,
// and several topic labels read like disclosures — `Boards safety (the override on
// every retrieval — …): USA Hockey — Heads Up Hockey Program Guide …` appears in seven
// documents and is a CITATION with a descriptive label, not a buried safety note. A
// census that reads only the first few words will call it a note; it is not. Promoting
// a citation list into the visible notes block is a regression in the other direction.
// The test is the paragraph's BODY: a note says what is or is not established, a source
// says where something came from.
//
// ⚠️ AND DO NOT ADD `-` FOR BULLETS. `•` is here because technique/shooting.md writes
// its continuation bullets as literal `• …` paragraphs. A markdown `- …` bullet parses
// as a `list` node and is already carried by the continuation branch below, on the
// strength of the lead-in above it. A `-` lead would promote any list that happened to
// follow a source line.
//
// To re-derive: parse each content file, take the nodes after the `*Sources — …*`
// paragraph, run this split, and READ every paragraph it files as a source.
// ⚠️ THIS PATTERN AND `VERIFICATION_MARKERS` IN `scripts/md_to_speech.py` SHARE
// VOCABULARY AND DO OPPOSITE THINGS. **Do not unify them.**
//   * A lead matched HERE PROMOTES the paragraph out of the collapsed
//     <details class="sources"> into a visible <aside> on the page.
//   * A lead matched THERE DROPS the paragraph from the audio entirely.
// The same opening string therefore makes a disclosure more visible to a reader
// and less audible to a listener. They are not two copies of one list that have
// drifted; they are two lists with opposite effects, and deriving one from the
// other would be a bug. As of 2026-09-01: 24 leads here, 8 there.
// ⚠️ Adding a lead here does NOT make a buried disclosure audible. `skating.md`
// voices "See the verification note at the foot of this document" twice, and the
// note is now visible on the page and still deleted from the podcast.
const NOTE_START_RE =
  /^\s*(?:[⚠❗🚫]\uFE0F?\s*)?\**\s*(verification note|unverified|not verified|could not be verified|could not verify|not established|not measured|not independently verif|not used as sources|unpublished|flagged as|limits|limitations|caveats|scope note|scope of|rules verified|note on|notes on|methodology note|correction|in-house note|edition note|provenance|•)/iu;
const SOURCES_RE = /^\s*Sources\s*[—–-]/;

/** Flatten an mdast subtree to plain text. */
function toText(node) {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  if (Array.isArray(node.children)) return node.children.map(toText).join('');
  return '';
}

/** A generic block wrapper. `blockquote` maps to an element wrapping block children. */
function wrapper(hName, properties, children) {
  return {
    type: 'blockquote',
    data: { hName, hProperties: properties },
    children,
  };
}

/** A generic inline-ish block (paragraph handler: element with inline children). */
function inline(hName, properties, children) {
  return {
    type: 'paragraph',
    data: { hName, hProperties: properties },
    children,
  };
}

/**
 * Resolve a relative markdown cross-link to a site URL.
 *
 * Links appear as `faceoffs.md`, `../systems/faceoffs.md` and, between siblings
 * in the same layer directory, a bare `rules_primer.md`.
 *
 * Resolution is by **basename**, which is unique across the whole corpus, so it
 * does not depend on knowing which file we are currently in — which matters
 * because the content-layer pipeline does not reliably expose the source path.
 * That is also why the directory part of the link is deliberately not trusted:
 * a sibling link carries no directory at all, and one layer directory's
 * document may be reached from another by any number of `../` steps.
 *
 * Anything that cannot be resolved is left untouched and caught by
 * scripts/check-links.mjs, which runs against the built HTML and fails the
 * build. That is what caught the layer-directory move: this function used to
 * carry a hardcoded `positions/` fallback, which silently stopped covering the
 * corpus the moment there were seven layer directories rather than one.
 */
const basenameIndexCache = new WeakMap();

function basenameIndex(knownIds) {
  let index = basenameIndexCache.get(knownIds);
  if (!index) {
    index = new Map();
    for (const id of knownIds) index.set(id.split('/').pop(), id);
    basenameIndexCache.set(knownIds, index);
  }
  return index;
}

export function resolveDocHref(href, knownIds) {
  if (!href) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return null; // absolute / protocol
  if (href.startsWith('/')) return null;
  if (href.startsWith('#')) return null;

  const hashAt = href.indexOf('#');
  const hash = hashAt === -1 ? '' : href.slice(hashAt);
  const filePath = hashAt === -1 ? href : href.slice(0, hashAt);
  if (!filePath.endsWith('.md')) return null;

  const segments = filePath.split('/').filter((s) => s && s !== '.' && s !== '..');
  if (segments.length === 0) return null;
  const asPath = segments.join('/').replace(/\.md$/, '');
  const base = segments[segments.length - 1].replace(/\.md$/, '');

  if (knownIds.has(asPath)) return `/${asPath}/${hash}`;

  const byBasename = basenameIndex(knownIds).get(base);
  if (byBasename) return `/${byBasename}/${hash}`;

  return null;
}

/** Detach `count` nodes starting at `from` and return them. */
function take(parentChildren, from, count) {
  return parentChildren.splice(from, count);
}

let diagrams = null;
function diagramManifest() {
  if (diagrams) return diagrams;
  try {
    diagrams = JSON.parse(
      readFileSync(new URL('../data/diagrams.json', import.meta.url), 'utf8'));
  } catch {
    diagrams = {};
  }
  return diagrams;
}

let drills = null;
function drillManifest() {
  if (drills) return drills;
  try {
    drills = JSON.parse(
      readFileSync(new URL('../data/drills.json', import.meta.url), 'utf8'));
  } catch {
    drills = {};
  }
  return drills;
}

export default function remarkCorpus(options = {}) {
  const knownIds = new Set(options.knownIds ?? []);

  return function transformer(tree, file) {
    const children = tree.children;

    // ------------------------------------------------------------ diagrams
    //
    // Content writes `![](diagram:<id>)` and nothing else — no alt text. The
    // caption is a teaching sentence carrying the section's hedges, and it is the
    // only thing a listener or a screen-reader user receives, so it is a claim.
    // A claim written in two files eventually disagrees with itself, so it lives
    // once in the diagram's spec and is read from the manifest here.
    //
    // The SVG is inlined rather than linked. That keeps it themable and printable
    // as vector, and it is also the only form the EPUB can take without image
    // manifest entries. Its internal ids are content-hashed by the renderer, so
    // several diagrams on one page do not collide.
    //
    // An unresolved id throws. A diagram that silently renders as nothing is the
    // failure this corpus is least able to see: the page still looks finished.
    visit(tree, 'image', (node, index, parent) => {
      if (!node.url?.startsWith('diagram:') || !parent || index === undefined) return;
      const id = node.url.slice('diagram:'.length);
      const d = diagramManifest()[id];
      if (!d) {
        throw new Error(
          `unknown diagram id "${id}". Run "node scripts/build-diagrams.mjs" — ` +
          `and if it is still unknown, the reference is to a diagram that does not exist.`);
      }
      let svg = '';
      try {
        svg = readFileSync(new URL(`../../public${d.svg}`, import.meta.url), 'utf8');
      } catch {
        throw new Error(`diagram "${id}" is in the manifest but ${d.svg} is missing.`);
      }
      // THE CAPTION REACHES ASSISTIVE TECHNOLOGY ONCE, AS THE VISIBLE <figcaption>.
      // `lib/rink.mjs` longDesc() writes `describe + " " + caption` into the SVG's <desc>,
      // which is right for the standalone file in public/diagrams/ (no figcaption travels
      // with it). Inline, the figcaption is on the page, so the caption is cut out of
      // the INLINED <desc> here and the figcaption is left exposed — see the comment
      // above the figcaption below for why the text copy wins over the <desc> copy.
      // Anything else in <desc> (the drawn description; the notation key's source
      // attribution) is left exactly as built.
      {
        const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const cap = escXml(String(d.caption).trim());
        const m = /<desc>([\s\S]*?)<\/desc>/.exec(svg);
        const at = m ? m[1].indexOf(cap) : -1;
        // ⚠️ A BUILD ERROR, NOT A SKIP. If the caption cannot be found in <desc> the
        // two copies have drifted, and exposing the figcaption anyway would read the
        // caption twice (or a stale one once). Rebuild the diagrams before the site.
        if (at < 0) {
          throw new Error(
            `diagram "${id}": its caption is not inside the built SVG's <desc>, so it cannot be ` +
            `de-duplicated against the visible <figcaption>. Run "node scripts/build-diagrams.mjs".`);
        }
        const rest = (m[1].slice(0, at) + m[1].slice(at + cap.length)).replace(/\s{2,}/g, ' ').trim();
        const start = m.index;
        const end = m.index + m[0].length;
        svg = svg.slice(0, start) + (rest ? `<desc>${rest}</desc>` : '') + svg.slice(end);
      }
      // A caption is written for the document that owns the diagram, and says
      // things like "the section" and "this document" meaning that one. The first
      // time a diagram was referenced from anywhere else, those phrases silently
      // re-pointed at the host — and the figcaption is emitted verbatim, so a
      // listener heard a claim about a method the host document never states.
      // Rather than forbid cross-references (they are how a reader finds the
      // diagram that already exists instead of one being drawn twice), say where
      // the picture comes from whenever it is not at home.
      const here = String(file?.data?.astro?.frontmatter?.__id ?? file?.path ?? '');
      const away = d.owner && here && !here.includes(d.owner.replace(/^content\//, '').replace(/\.md$/, ''));
      // The SVG goes in its own box so a wide diagram can scroll without dragging its
      // caption out of view — the caption is the teaching sentence, and a reader who
      // scrolls the picture must not lose it.
      //
      // ⚠️ THE FIGCAPTION IS NO LONGER aria-hidden (21 October 2026). It was hidden
      // because the SVG's <desc> carried the same words, and the de-duplication argument
      // below is still right: the caption must be announced ONCE. What changed is WHICH
      // copy is exposed. The <desc> copy was the accessible DESCRIPTION, appended after
      // a `describe` that runs to thousands of characters: a screen-reader user could
      // not move through it by sentence, heard it only if their reader announces
      // descriptions at all, and got none of the `.warn-inline` escalation the visible
      // caption carries — so a safety instruction ("pull up rather than finish on the
      // goalie") sat at the tail of the least-reachable string on the page. A site
      // review reported the caption as unreachable. The figcaption is ordinary text in
      // reading order, so the caption is now cut from the INLINED <desc> (above, where
      // the SVG is read) and the figcaption is exposed. One copy, the reachable one.
      //
      // The historical notes below describe the hidden era and are kept as record.
      //
      // ⚠️ UPDATED 4 September 2026, AND THE OLD WORDING WAS LEFT LIVE FOR A WHILE. This
      // said "<title> already carries the same words", which WAS true until the caption
      // moved out of <title>. A browser renders <title> as a HOVER TOOLTIP, and the corpus
      // was shipping a median 1,280-character one (worst 4,471) on all 167 diagrams, which
      // the owner reported as a readability defect. <title> is now a SHORT NAME and <desc>
      // carries `describe` + `caption`.
      //
      // ⚠️ THE DE-DUPLICATION ARGUMENT SURVIVES THE CHANGE AND THE JUSTIFICATION DID NOT.
      // Anyone removing this aria-hidden must check <desc>, not <title> — reading the old
      // comment and checking <title> would have found short text there and concluded the
      // caption was no longer duplicated, which is how the wrong thing gets deleted.
      //
      // ⚠️ WHEN THE BOX ACTUALLY SCROLLS IT IS A REGION, AND IT HAS TO BE REACHABLE.
      // Only a full-sheet diagram overflows (`figure.diagram--full .diagram-scroll` is
      // the one rule with `overflow-x: auto`), and at 375 px it shows 346 of the SVG's
      // 640 — 54%. The rest was reachable only by dragging: no tab stop, no role, no
      // name. `.table-scroll` has carried `tabindex="0" role="region" aria-label` since
      // it was written, so this is that pattern, not a second one.
      //
      // The attributes are conditional rather than blanket, and that is deliberate: the
      // other ~74 diagrams do not overflow, and giving every one of them a tab stop and
      // a "scrollable horizontally" announcement would be 74 focus stops that scroll
      // nothing — trading a real defect for a noisier one. The condition is the same
      // `d.half === false` that adds the class below, so the two cannot drift.
      //
      // ⚠️ AND `d.half === false` IS STILL NOT THE QUESTION. It says the box has
      // `overflow-x: auto`; it does not say the box overflows, and whether it does is a
      // question about the VIEWPORT, which a build cannot ask. Above 60rem global.css
      // floors the SVG at `min(640px, 100%)` instead of 640px — the rule that stops a
      // full sheet scrolling on a laptop at all — so on a desktop every one of these tab
      // stops is dead by construction, announcing a scroll that cannot happen.
      //
      // `data-scroll-region` opts the box into public/scroll-regions.js, which measures
      // `scrollWidth`/`scrollHeight` against the client box and rewrites these three
      // attributes on load and on resize. The build-time attributes are LEFT IN as the
      // no-JS baseline rather than removed: with scripting off, a dead tab stop is noise
      // and a missing one is 46% of the picture reachable by pointer-drag alone. That
      // trade is argued in full in the header of scroll-regions.js.
      // ⚠️ The same pair exists for tables in rehype-corpus.mjs and must not drift from
      // this one: same three attributes, same opt-in attribute, same baseline.

      // Split a caption at its first warning glyph. No glyph, no change — the common case
      // is one text node exactly as before.
      const captionNodes = (caption) => {
        const at = caption.indexOf('\u26a0');
        if (at < 0) return [{ type: 'text', value: caption }];
        const before = caption.slice(0, at);
        const warn = caption.slice(at).trim();
        const nodes = [];
        if (before.trim()) nodes.push({ type: 'text', value: before });
        nodes.push(wrapper('span', { className: ['warn-inline'] }, [{ type: 'text', value: warn }]));
        return nodes;
      };
      const scrolls = d.half === false;
      const kids = [
        wrapper('div', scrolls
          ? { className: ['diagram-scroll'], tabindex: '0', role: 'region',
              'aria-label': 'Diagram, scrollable horizontally',
              // The noun for the runtime label, and the script's whole selector. A
              // half sheet is deliberately left without it: it is `overflow: visible`
              // and can never scroll, so observing one would be a forced reflow on
              // every resize to reach a foregone answer — and half sheets are the
              // large majority of the diagrams in the corpus.
              'data-scroll-region': 'Diagram' }
          : { className: ['diagram-scroll'] },
          [{ type: 'html', value: svg }]),
        // ⚠️ A CAPTION CAN CARRY A SAFETY WARNING, AND THE CAPTION LAYER IS THE LIGHTEST
        // TEXT ON THE PAGE. `figure.diagram figcaption` is 0.9rem in `--text-muted`, beside
        // 17px `--text` body prose. A site review found a spinal-injury warning — "the
        // head-down collision that ducking produces can break your neck at walking speed" —
        // rendering as the faintest thing on its page, in four captions.
        //
        // The inline-warning pass above cannot reach these: captions come from
        // `site/src/data/diagrams.json`, not from the markdown this plugin walks. So split
        // the caption at the first ⚠️ and give the remainder the same `.warn-inline` run the
        // prose pass uses, which lifts it out of `--text-muted` onto `--warn` with the amber
        // ground and the left border. One mechanism, not a second one.
        //
        // Everything before the glyph stays muted caption prose — that half is describing the
        // picture, and promoting it too would flatten the distinction this fixes.
        wrapper('figcaption', {}, captionNodes(d.caption)),
      ];
      // ------------------------------------------------- the route to the key
      //
      // ⚠️ 32 DOCUMENTS DRAW DIAGRAMS AND TWO OF THEM LINK THE KEY. Neither of the two
      // is a systems or a positions document, which is where a reader who has never met
      // the notation actually meets it. The site's nav DOES carry the route — it is on
      // 49 of 53 built pages — but below 60rem `SidebarNav.astro` is plain flow at the
      // BOTTOM of the document, and its own comment records a page measured at
      // 100,765 px tall at 375x812. So a phone reader who meets a glyph in §3 reaches
      // the key by scrolling the whole document. Nothing at the diagram itself pointed
      // anywhere: this transform emitted no link of any kind, and there is no in-picture
      // legend in any of the built SVGs.
      //
      // WHY HERE AND NOT THIRTY HAND-WRITTEN `Related:` LINES. This transform already
      // knows the id, the manifest entry and — via `away` — whether the host owns the
      // diagram, so one emitter fixes every document at once and cannot fall out of step
      // the way thirty copies would.
      //
      // ⚠️ IT IS SITE-ONLY BY CONSTRUCTION, AND THAT WAS CHECKED RATHER THAN ASSUMED.
      // The speech pass never walks this HTML: `md_to_speech.py` resolves
      // `diagram:<id>` straight out of `site/src/data/diagrams.json` and voices the
      // CAPTION. So nothing added here is spoken, and a listener is not made to hear
      // "symbol key" 331 times. Anything of this shape that needs to reach a listener
      // has to go in the caption instead, where it costs a sentence in every document
      // the diagram is embedded in.
      //
      // THE LINK TEXT ASSERTS NO MAPPING, DELIBERATELY. A bare "Symbol key" routes only
      // a reader who already suspects the glyphs are coded; a reader who assumes
      // circle-versus-triangle is universal has no reason to click, and that is the
      // reading the destination exists to break ("that pairing is this guide's own
      // convention, not a universal one"). Naming the two encodings — the shapes and the
      // fills — is what creates the suspicion. What it does NOT do is say what either
      // means: a mapping written here would be a second copy of the key, in the one
      // layer that is hardest to review, and the corpus's whole defect history is
      // layers drifting apart. The qualification belongs at the destination, which
      // carries it in its first bold sentence.
      //
      // THE HREF IS RESOLVED, NOT HARD-CODED, so a rename cannot leave a dead link:
      // `resolveDocHref` returns null for an unknown id and then nothing is emitted.
      // `check-links.mjs` runs against the built HTML and fails the build, so a
      // hard-coded path would have been a build break waiting for a file move.
      //
      // ⚠️ THE REPETITION IS A REAL COST AND IT IS BOUNDED RATHER THAN AVOIDED. This
      // fires on EVERY figure, because "once per page, on the first diagram" recreates
      // the defect for a reader who scrolls to §7 or enters at a heading anchor — which
      // is the same distance argument that condemns the nav route. The cost is held to
      // one line by reusing the `.diagram-source` slot: a figure carried 0 or 1 line of
      // furniture before and carries exactly 1 after, never 2. The worst page is
      // winger.md at 27 figures. If an owner would rather pay the §7 reader than the 27
      // lines, the change is to guard this block with a per-file flag — the judgement is
      // about repetition, not about the route.
      const keyHref = resolveDocHref('reading-diagrams/reading_ice_hockey_diagrams.md', knownIds);
      // Suppressed on the key document's own page: a figure there must not link to the
      // page it is on. `away` gives this for free for the notation key itself, but the
      // test is the HOST, not the owner, so it is written against `here`.
      const onKeyDoc = here.includes('reading-diagrams/reading_ice_hockey_diagrams');
      const sourceKids = [];
      if (away) {
        sourceKids.push({ type: 'text',
          value: `Diagram from ${d.owner.replace(/^content\/[^/]+\//, '').replace(/\.md$/, '').replace(/_/g, ' ')}` });
      }
      if (keyHref && !onKeyDoc) {
        if (sourceKids.length) sourceKids.push({ type: 'text', value: ' \u00b7 ' });
        sourceKids.push({
          type: 'link',
          url: keyHref,
          data: { hProperties: { className: ['diagram-key-link'] } },
          children: [{ type: 'text', value: 'What the shapes and fills mean' }],
        });
      }
      // `inline()`, not `wrapper()`. This paragraph now holds a LINK beside text, and
      // the two helpers differ exactly there: `wrapper` produces a blockquote node, whose
      // mdast-to-hast handler calls `state.wrap(..., true)` and interleaves newline text
      // nodes between children — harmless around a lone string, which is all this slot
      // ever held before, and noise once there are three inline children to separate.
      // `inline()` is the paragraph handler, which is what "an element with inline
      // children" means and what this is.
      if (sourceKids.length) {
        kids.push(inline('p', { className: ['diagram-source'] }, sourceKids));
      }
      // A full-sheet diagram is 204 rink-feet wide against a half sheet's 104, so at
      // the same column width every mark in it renders at half the size — labels land
      // around 5 px on a phone. Scaling the glyphs up to compensate would draw players
      // bigger than players are, so instead the figure is marked and the stylesheet
      // gives it a minimum width and lets it scroll inside its own box. The geometry
      // is the thing this corpus asserts; legibility is the thing CSS can fix.
      const cls = ['diagram'];
      if (d.half === false) cls.push('diagram--full');
      parent.children[index] = wrapper('figure', { className: cls }, kids);
    });

    // -------------------------------------------------------------- drills
    //
    // `![](drill:<id>)` embeds one skating-drill diagram, built by
    // scripts/build-drills.mjs from src/drills/. It is deliberately a smaller
    // mechanism than `diagram:` above: a drill has no caption (the page prose
    // describes the drill), no owner document and no shapes-and-fills key (its
    // legend is drawn inside the picture). Its text alternative is the SVG's own
    // <title> + <desc>, which the SVG names through aria-labelledby; the build
    // prefixes every internal id with the drill id, so fifty drills inlined on one
    // page neither collide nor point their labels and arrowheads at the first one.
    //
    // It reuses `figure.diagram` for spacing and the scale-to-column rule, plus
    // `figure.drill` for the drill-specific bits in global.css. A 22 x 12 ft canvas
    // is a half-sheet shape, so it scales to the column and never scrolls.
    //
    // An unknown id throws, as a diagram's does: a missing picture must break the
    // build, not ship a page that looks finished.
    visit(tree, 'image', (node, index, parent) => {
      if (!node.url?.startsWith('drill:') || !parent || index === undefined) return;
      const id = node.url.slice('drill:'.length);
      const d = drillManifest()[id];
      if (!d) {
        throw new Error(
          `unknown drill id "${id}". Run "node scripts/build-drills.mjs" — ` +
          `and if it is still unknown, the reference is to a drill that does not exist in src/drills/.`);
      }
      let svg = '';
      try {
        svg = readFileSync(new URL(`../../public${d.svg}`, import.meta.url), 'utf8');
      } catch {
        throw new Error(`drill "${id}" is in the manifest but ${d.svg} is missing. Run "node scripts/build-drills.mjs".`);
      }
      parent.children[index] = wrapper('figure', { className: ['diagram', 'drill'] }, [
        wrapper('div', { className: ['diagram-scroll'] }, [{ type: 'html', value: svg.trim() }]),
      ]);
    });

    // A marker is its own markdown paragraph, so the figure above lands INSIDE a <p>.
    // A <figure> cannot live in a <p>, and the shipped HTML carried a literal empty
    // `<p></p>` before AND after every diagram (659 of them). Lift each figure out of
    // its paragraph. Text either side of it (a marker written with no blank line after
    // a list item becomes a lazy continuation of that item's paragraph) stays a
    // paragraph of its own; the first keeps the original node and its data.
    const isFigure = (n) => n?.type === 'blockquote' && n.data?.hName === 'figure';
    const isBlank = (c) => (c.type === 'text' && !c.value.trim()) || c.type === 'break';
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index === undefined || !node.children.some(isFigure)) return;
      const kids = node.children;
      const out = [];
      let run = [];
      let reused = false;
      const flush = () => {
        while (run.length && isBlank(run[run.length - 1])) run.pop();
        while (run.length && isBlank(run[0])) run.shift();
        if (run.length && !reused) {
          node.children = run;
          out.push(node);
          reused = true;
        } else if (run.length) {
          out.push({ type: 'paragraph', children: run });
        }
        run = [];
      };
      for (const c of kids) {
        if (isFigure(c)) {
          flush();
          out.push(c);
        } else {
          run.push(c);
        }
      }
      flush();
      parent.children.splice(index, 1, ...out);
      return [SKIP, index + out.length];
    });

    // ----------------------------------------------------------- key facts
    //
    // ```facts blocks are structure, not code. Left alone they reach Astro's
    // default Shiki highlighter and render as an unreadable dark code block —
    // which is exactly what shipped, in 763 places, because "valid markdown
    // that renders readably" was assumed rather than looked at.
    //
    // Each line is `Label: value`. That is a definition list, so emit one and
    // let CSS do the rest. Anything unparseable is kept verbatim as its own
    // row rather than dropped, because silently losing a fact is worse than
    // showing an ugly one.
    visit(tree, 'code', (node, index, parent) => {
      if (node.lang !== 'facts' || !parent || index === undefined) return;

      const rows = [];
      for (const line of node.value.split('\n')) {
        if (!line.trim()) continue;
        const m = /^([A-Z][A-Za-z ]*?):\s+(.+)$/.exec(line);
        rows.push(
          inline('dt', { class: 'facts__label' }, [
            { type: 'text', value: m ? m[1] : '' },
          ]),
        );
        // The value is parsed as inline markdown, not kept as a raw text node.
        // Emitting it verbatim shipped literal asterisks to the reader in five
        // places — one of them inside a match-penalty rule, where `*whether or
        // not an injury occurs*` rendered as punctuation noise. The house style
        // uses emphasis in facts values, so the fix belongs here and not in the
        // content. Anything that fails to parse falls back to the raw text,
        // because losing a fact is worse than showing an ugly one.
        const raw = m ? m[2] : line.trim();
        let valueChildren;
        try {
          const first = fromMarkdown(raw).children[0];
          valueChildren =
            first && first.type === 'paragraph' && first.children.length
              ? first.children
              : [{ type: 'text', value: raw }];
        } catch {
          valueChildren = [{ type: 'text', value: raw }];
        }
        rows.push(inline('dd', { class: 'facts__value' }, valueChildren));
      }
      if (!rows.length) return;

      parent.children[index] = wrapper('dl', { class: 'facts' }, rows);
    });

    // ---------------------------------------------------------------- links
    visit(tree, 'link', (node) => {
      const resolved = resolveDocHref(node.url, knownIds);
      if (resolved) node.url = resolved;
    });

    // ------------------------------------------------------------------ H1
    const h1 = children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    if (h1 !== -1) children.splice(h1, 1);

    // -------------------------------------------------------- doc header
    const headerIdx = children.findIndex(
      (n) => n.type === 'blockquote' && /^\s*Rule set:/.test(toText(n)),
    );
    if (headerIdx !== -1) {
      const bq = children[headerIdx];
      const parts = [];
      let relatedNav = null;

      for (const child of bq.children) {
        const text = toText(child);
        if (/^\s*Related:/.test(text)) {
          const links = [];
          visit(child, 'link', (link) => {
            link.data = link.data || {};
            link.data.hProperties = { ...(link.data.hProperties || {}), class: 'chip' };
            links.push(link);
          });
          relatedNav = inline('nav', { class: 'doc-header-related', 'aria-label': 'Related documents' }, [
            inline('span', { class: 'doc-header-label' }, [{ type: 'text', value: 'Related' }]),
            ...links,
          ]);
        } else if (/^\s*Rule set:/.test(text)) {
          child.data = { ...(child.data || {}), hProperties: { class: 'doc-header-ruleset' } };
          parts.push(child);
        } else {
          const cls = WARNING_RE.test(text) ? 'doc-header-note is-warning' : 'doc-header-note';
          child.data = { ...(child.data || {}), hProperties: { class: cls } };
          parts.push(child);
        }
      }

      children[headerIdx] = wrapper('div', { class: 'doc-header' }, [
        ...parts,
        ...(relatedNav ? [relatedNav] : []),
      ]);
    }

    // --------------------------------------------------------- callouts
    // Every remaining blockquote is a callout, not a quotation. Warnings are
    // load-bearing (they change what a reader does), so they are typed.
    visit(tree, 'blockquote', (node) => {
      if (node.data?.hName) return; // already transformed above
      const text = toText(node.children[0] ?? node);
      let kind = 'note';
      // Typed by *any* block inside it, not just the first. A callout whose
      // opening line is a neutral note and whose second paragraph warns you
      // about a penalty is a warning — reading only the first child gave the
      // warning a neutral panel, which is the one case where the styling
      // matters most.
      const warns = (node.children ?? []).some((c) => WARNING_RE.test(toText(c)));
      if (WARNING_RE.test(text) || warns) kind = 'warning';
      else if (VERIFY_RE.test(text)) kind = 'verify';
      node.data = {
        ...(node.data || {}),
        hName: 'aside',
        // role="note" on the warning panel only: an advisory aside, announced as
        // such, rather than a complementary landmark. Kept AFTER `class` so the
        // serialised tag still opens `<aside class="callout callout-warning"`.
        hProperties:
          kind === 'warning'
            ? { class: `callout callout-${kind}`, role: 'note' }
            : { class: `callout callout-${kind}` },
      };
      if (CRISIS_RE.test(text)) nowrapPhoneNumbers(node);
    });

    // ------------------------------------ warnings written as bare paragraphs
    // A warning is load-bearing whichever syntax it arrives in. Some are
    // written as blockquotes and were promoted above; others are written as
    // plain paragraphs opening with ⚠️.
    //
    // This comment used to justify that split by asserting that "a blockquote
    // does not reach the speech layer — md_to_speech.py drops the quoted form,
    // so a penalty warning written as `> ⚠️ …` is never read aloud."
    // THAT IS FALSE against the current script, and was measured false on
    // 2026-08-29: rendering body_contact_and_battles puts §5's blockquote
    // restriction into 025.ssml verbatim ("This section applies only in leagues
    // that permit body checking…"). `render_quote` converts blockquotes; only
    // header blockquotes matching "rule set:" in their first 40 chars are
    // dropped. A future author acting on the old claim would have restructured
    // safety warnings to escape a speech-layer problem that does not exist.
    //
    // The site used to style only the blockquote form. That split the corpus
    // almost exactly in half — a browser pass found 31 warning glyphs inside
    // styled callouts and 31 in unstyled `<p>`, across 16 documents — so the
    // warning telling a reader that kicking is a match penalty rendered as
    // ordinary prose directly above a routine facts block rendered as a
    // coloured panel. Choosing the speech layer should not cost the visual one.
    //
    // This pass reaches every warning that *begins* a block. The ones that do
    // not are handled by the inline pass below, which is where the majority of
    // them turned out to live.
    // Recursive, not just top level: warnings also sit inside list items and
    // inside sections built by the transforms above. Skip any paragraph that is
    // already the child of a callout, or it would be wrapped twice.
    visit(tree, 'paragraph', (node, index, parent) => {
      if (!parent || index === null || node.data?.hName) return;
      if (!WARNING_RE.test(toText(node))) return;
      const parentClass = parent.data?.hProperties?.class ?? '';
      if (typeof parentClass === 'string' && parentClass.includes('callout')) return;
      parent.children[index] = wrapper('aside', { class: 'callout callout-warning', role: 'note' }, [node]);
      return [SKIP, index + 1];
    });

    // ------------------------------------ warnings written mid-sentence
    //
    // The two passes above only reach a warning that *starts* a block. Counted in
    // the built HTML, most do not. Two cache-free builds of the same content
    // state, before and after this pass, found 259 warning glyphs rendered
    // site-wide: 104 of them inside a callout and 155 with no more weight than
    // the prose around them. The unstyled 155 were 81 in paragraphs, 65 in list
    // items, 3 in table cells and 6 in diagram captions. That is a snapshot of
    // one day's corpus, not a fixed figure — it moves whenever a document is
    // written — but the proportion is the point and it is not close.
    //
    // They are written that way because they cannot easily be written any other
    // way: a warning inside a list item cannot be lifted into a blockquote
    // without fragmenting the list, and one qualifying the sentence before it
    // would lose that sentence if it were moved.
    //
    // So the warning is marked where it stands rather than moved. That is a
    // rendering change and nothing else — the count of warnings in content/ does
    // not move, only their weight on the page. The alternative was a content
    // edit across about thirty documents to satisfy the stylesheet, which is
    // the wrong way round.
    //
    // Two shapes are wrapped, and the bold run goes inside the wrapper with the
    // glyph, because the glyph alone is not the warning — the sentence is:
    //
    //   a. `**⚠️ …**`      — a strong run whose own text opens with the glyph.
    //   b. `⚠️ **…**`      — a bare glyph immediately followed by a strong run.
    //
    // Anything already inside a warning-coloured container is left alone.
    // `.callout-warning > p:first-child strong` already colours those, and
    // wrapping them again would draw a second mark inside the first. A warning
    // inside a *note* callout is not skipped: that panel is not warning-coloured,
    // so the glyph in it is as unmarked as one in open prose.
    //
    // ⚠️ THIS PARAGRAPH USED TO END THE MATTER AND WAS WRONG ON ITS OWN EXAMPLE.
    // It said five glyphs stayed unmarked because they were "a bare glyph
    // mid-paragraph with no bold run after it", and then gave as the example
    // `… ⚠️ Under **Hockey Canada Rule 6.11(b)(ii)** …` — which HAS a bold run
    // after it. Only the word `Under` intervenes. Shape (c) above covers that
    // case and the rest of its kind.
    //
    // ⚠️ AND ITS REPLACEMENT WAS WRONG ON ITS OWN EXAMPLE TOO. It claimed six and
    // said shape (c) "now covers them", counting among the six
    // `**Read as four cumulative conditions rather than four alternatives** — ⚠️
    // that is this document's reading …` in systems/forechecking_systems.md.
    // Shape (c) never reached that one and could not: the strong run PRECEDES the
    // glyph, so none of (a), (b) or (c) match, and it rendered at rgb(27,28,30)
    // — plain body text — on a screen carrying two other ⚠️ in full amber. It was
    // fixed in content instead, by bolding the caveat that FOLLOWS the glyph, so
    // shape (b) fires. ⚠️ The lesson is not "get the number right". It is that a
    // comment which counts its own coverage will be wrong the next time anyone
    // writes a warning — twice now, in this file, in the same paragraph. Counts
    // have been removed from it; the method for re-deriving them is above.
    //
    // ⚠️ A fourth shape — "glyph, then prose to the end of the sentence, with no
    // strong run at all" — was considered and REJECTED. Two reasons, in order of
    // weight. First, it has nothing to bound it: (a), (b) and (c) all end at the
    // close of a strong run the author put there, and a fourth shape would have
    // to GUESS the end, in a corpus whose sentences are full of rule numbers
    // containing full stops (`6.11(b)(ii)`, `82.2(V)`) and of quoted rulebook
    // text containing sentence punctuation. That is the objection the old comment
    // raised against (c) and it was wrong there, because (c) ends where (b) ends;
    // it is right here. Second, measured in dist/ on 31 August 2026 it would have
    // bought almost nothing: AS MEASURED ON 31 AUGUST 2026, no warning glyph
    // remained unmarked in visible body prose anywhere on the site.
    // ⚠️ THAT IS A DATED MEASUREMENT, NOT A STANDING INVARIANT, and an earlier
    // version of this comment stated it as one. It went stale within two rounds:
    // a browser census on 2 September 2026 found TWO unmarked glyphs in visible
    // body prose — one of them three lines from a fully-marked one in the SAME
    // list item, so a reader got the lesson and its counter-example in one
    // paragraph. Both were CONTENT defects and both were repaired. ⚠️ NEITHER was
    // fixable by widening WARNING_NEAR_RE: one gap contained an em dash, which the
    // character class excludes, and the other was followed by an EMPHASIS node,
    // which the loop below skips at any distance. ⚠️ IT WILL GO STALE AGAIN THE
    // NEXT TIME ANYONE WRITES A WARNING — re-run the census, do not trust this
    // sentence. Every one
    // that was left sat in a facts-block value, an SVG <title>, or a sources
    // trailer inside a collapsed <details> — see below. To re-check, walk the
    // text nodes of <main> in dist/ and report every warning glyph with no
    // `.warn-inline` or `.callout-warning` ancestor.
    // ⚠️ And raising the amber count is not free. Every ⚠️ that still renders
    // plain reads as LESS important once a reader has learnt that ⚠️ means amber.
    // That is an argument for fixing the last few in content, one sentence at a
    // time, and against a regex that fires corpus-wide on unbounded prose.
    //
    // What genuinely stays unmarked, and should: diagram captions, which come
    // from the diagram manifest rather than this markdown and are handled
    // separately; table-of-contents entries, where the heading itself carries the
    // mark; and SVG <title> AND <desc> elements, which are accessible names and
    // long descriptions with no visible rendering to colour.
    //
    // ⚠️ <desc> WAS MISSING FROM THAT LIST AND IT COST A WAVE. A checker that
    // mirrored this comment counted <desc> text as untreated and reported 210
    // bare glyphs corpus-wide when 97 were visible; ten agents were briefed off
    // the inflated figure. Worse than the wasted effort: each <desc> string is a
    // SECOND COPY of a caption whose visible <figcaption> twin is ALREADY wrapped
    // correctly here by captionNodes(), so an agent sent to "repair" one would
    // have edited text that was already right — and caption text is frequently a
    // shared constant, so the damage would have propagated to hosts nobody was
    // looking at. The agents caught it; this comment did not.
    //
    // ⚠️⚠️ READ THE NEXT PARAGRAPH WITH ITS SCOPE. It is about a glyph followed by
    // PLAIN PROSE in a facts value. It is NOT a statement that a facts value
    // cannot be coloured, and it was read that way on 24 September 2026: an agent
    // left SIX repairable lines alone, citing this comment's "get no treatment at
    // all" plus a true corpus-wide count of ZERO `dd.facts__value` containing a
    // <strong>. Both were real evidence and the conclusion was still wrong.
    //
    // ⚠️ THE TWO PASSES DIFFER AND THAT IS THE WHOLE POINT. The BLOCK pass above
    // returns early on `hName`, so a facts `dd` never becomes a panel. THIS pass,
    // markInlineWarnings, has NO hName guard and recurses into it, so a glyph
    // followed by a `<strong>` run in a facts value DOES get a .warn-inline
    // wrapper. Confirmed on the built site. NO COUNT IS WRITTEN HERE: this line
    // said FOUR and the build held EIGHT. The four it named were one wave's; a
    // second wave's four were already in the same build.
    //
    // ⚠️ AND THE WAY IT WENT STALE IS THE POINT. The same commit corrected this
    // figure in CLAUDE.md and in the review record AND STOPPED BEFORE THIS FILE --
    // a correction that reached two layers and not the third, inside the commit
    // whose whole subject is corrections that reach two layers and stop. A commit
    // gate caught it. The direction was an UNDER-count, which is the dangerous one
    // here: an under-count of this exact figure is what satisfied an agent into
    // declaring six repairable facts lines structurally unrepairable.
    //
    // To count, structurally (an anchored grep on `facts__value"><span` returns 7 --
    // it misses the mid-value shape (c) instance, which is the one shape the
    // start-of-value cases do not exercise):
    //   python3 -c "import re,pathlib; print(sum('warn-inline' in m.group(1) for p in pathlib.Path('site/dist').rglob('index.html') for m in re.finditer(r'<dd class=\"facts__value\">(.*?)</dd>', p.read_text(encoding='utf-8'), re.S)))"
    // So the repair for a bare glyph in a facts value is the same as anywhere
    // else — bold the clause that states the hazard — subject only to
    // check_facts.py's character caps.
    //
    // ⚠️ "Never done before" is not "cannot be done": a corpus-wide count of zero
    // is a TRUE negative, and a true negative is exactly what stops the next
    // question. It satisfies a careful reader into declaring a repairable thing
    // unrepairable, which is the flattering direction because an impossibility
    // needs no work.
    //
    // What stays unmarked and is a judgement call, not an oversight: a single-
    // figure handful of the corpus's several thousand `dd.facts__value` values
    // open with ⚠️ FOLLOWED BY PLAIN PROSE and get no treatment at all — measured
    // identical in colour,
    // background and weight to a non-warning
    // sibling in the same panel, in both themes. The cause is the block-paragraph
    // pass above, which returns early on `node.data?.hName`, and a facts `dd` is
    // a paragraph carrying `hName: 'dd'`. Left alone deliberately: lifting that
    // guard would not colour the `dd`, it would REPLACE it with an <aside> and
    // destroy the <dl> for every one of them. Colouring them properly means a
    // modifier class here plus a rule in global.css — a stylesheet change, not a
    // plugin one — for a fraction of a percent of the values, inside a panel that
    // already has its own border and label colour, where the emoji is itself a
    // non-colour signal. To re-derive: count `dd.facts__value` in dist/ whose
    // text starts with a warning glyph, against the total.
    //
    // ⚠️ THE GLYPH MUST NOT WRAP ALONE. At narrow widths the ordinary space after
    // ⚠️ is a line-break opportunity, so the glyph could end one line and its
    // words start the next — an amber triangle stranded at a line end, pointing
    // at nothing. So the whitespace straight after the glyph (and its U+FE0F
    // selector) inside the wrapper becomes ONE U+00A0 no-break space: for shapes
    // (b)/(c) in the glyph text node built below, for shape (a) in the strong
    // run's first text node. Only the rendered HTML changes — md_to_speech reads
    // the markdown, not this plugin — and every WARNING_* / NOTE_START_RE test
    // uses `\s`, which matches U+00A0 in a JS regex.
    const bindGlyph = (value) => value.replace(/((?:⚠|❗|🚫)\uFE0F?)\s+/u, '$1\u00A0');
    const firstText = (n) => {
      if (n.type === 'text') return n;
      for (const c of n.children ?? []) {
        const t = firstText(c);
        if (t) return t;
      }
      return null;
    };
    const markInlineWarnings = (node, suppressed) => {
      const kids = node.children;
      if (!Array.isArray(kids)) return;
      const raw = node.data?.hProperties?.class ?? '';
      const cls = Array.isArray(raw) ? raw.join(' ') : String(raw);
      const inWarning = suppressed || /callout-warning|is-warning|warn-inline/.test(cls);

      if (!inWarning) {
        // Backwards, so a splice cannot disturb an index not yet visited.
        for (let i = kids.length - 1; i >= 0; i -= 1) {
          if (kids[i].type !== 'strong') continue;
          const strong = kids[i];
          if (WARNING_LEAD_RE.test(toText(strong))) {
            const lead = firstText(strong);
            if (lead) lead.value = bindGlyph(lead.value);
            kids[i] = inline('span', { class: 'warn-inline' }, [strong]);
            continue;
          }
          const prev = i > 0 ? kids[i - 1] : null;
          if (prev?.type !== 'text') continue;
          // Shape (b) first — the glyph immediately before the strong run — then
          // shape (c), which tolerates a few words between them.
          const tail = WARNING_TAIL_RE.test(prev.value)
            ? WARNING_TAIL_RE
            : (WARNING_NEAR_RE.test(prev.value) ? WARNING_NEAR_RE : null);
          if (!tail) continue;
          const at = prev.value.search(tail);
          const head = prev.value.slice(0, at);
          const glyph = prev.value.slice(at);
          const marked = inline('span', { class: 'warn-inline' }, [
            { type: 'text', value: bindGlyph(glyph) },
            strong,
          ]);
          kids.splice(i - 1, 2, ...(head ? [{ type: 'text', value: head }, marked] : [marked]));
        }
      }

      for (const child of node.children) markInlineWarnings(child, inWarning);
    };
    markInlineWarnings(tree, false);

    // ------------------------------------- explicit "Notes on verification"
    const notesHeading = children.findIndex(
      (n) => n.type === 'heading' && n.depth === 2 && /^notes on verification$/i.test(toText(n)),
    );
    if (notesHeading !== -1) {
      let end = notesHeading + 1;
      while (
        end < children.length &&
        !(children[end].type === 'heading' && children[end].depth <= 2) &&
        children[end].type !== 'thematicBreak'
      ) {
        end += 1;
      }
      const section = take(children, notesHeading, end - notesHeading);
      children.splice(
        notesHeading,
        0,
        wrapper('aside', { class: 'verification-notes' }, section),
      );
    }

    // ------------------------------------------------------------- footer
    const sourcesIdx = children.findIndex(
      (n) => n.type === 'paragraph' && SOURCES_RE.test(toText(n)),
    );
    if (sourcesIdx !== -1) {
      const footer = children.slice(sourcesIdx);
      children.length = sourcesIdx;

      // Drop the `---` that introduces the footer; the components have their own rule.
      while (children.length && children[children.length - 1].type === 'thematicBreak') {
        children.pop();
      }

      // The first paragraph is `*Sources — retrieved <date>:*`; keep the date as
      // part of the summary rather than as a stray line inside the disclosure.
      const heading = footer.shift();
      const headingText = toText(heading).replace(/[:*]\s*$/, '').trim();

      const sources = [];
      const notes = [];
      let inNote = false;
      for (const node of footer) {
        const text = toText(node).trim();
        if (NOTE_START_RE.test(text)) {
          inNote = true;
        } else if (inNote && (node.type === 'list' || /^\s*•/.test(text))) {
          // continuation of a note (bullet list under an "Unverified:" lead-in)
        } else {
          inNote = false;
        }
        (inNote ? notes : sources).push(node);
      }

      if (sources.length) {
        children.push(
          wrapper('details', { class: 'sources' }, [
            // The trailer's opening line becomes the summary. "Sources" is the
            // label; everything after the dash (the retrieval dates, and in a few
            // documents a scope note on them) is kept WORD FOR WORD but set
            // muted, so the closed box reads as "Sources" at a glance instead of
            // as a four-line bold sentence on a phone.
            inline('summary', { class: 'sources-summary' }, (() => {
              const m = /^(Sources)\s*[—–-]\s*(.+)$/s.exec(headingText);
              if (!m) return [{ type: 'text', value: headingText || 'Sources' }];
              return [
                { type: 'text', value: `${m[1]} ` },
                inline('span', { class: 'sources-summary__hint' }, [
                  { type: 'text', value: `— ${m[2]}` },
                ]),
              ];
            })()),
            wrapper('div', { class: 'sources-body' }, sources),
          ]),
        );
      }

      if (notes.length) {
        children.push(
          wrapper('aside', { class: 'verification-notes' }, [
            inline('p', { class: 'verification-notes-title' }, [
              { type: 'text', value: 'Verification notes' },
            ]),
            ...notes,
          ]),
        );
      }
    }

    // These three run LAST, over the finished top-level structure, because each
    // of them reads it: the footer split above decides where the sources start,
    // and the warning passes have already decided which paragraphs are panels.
    markInShort(tree, file);
    markCosts(children);
    markEssentials(children);
    recordReadingTime(children, file);
    // Before the text pass below, so the definitions it records carry no NBSP or
    // word joiner that the page shows as an ordinary space or nothing at all.
    markGlossaryTerms(children, file);

    // 🇬🇧 THE FLAG MUST NOT WRAP ALONE either — the same defect as the warning
    // glyph above, for the marker that scopes a sentence to British hockey. The
    // whitespace straight after every 🇬🇧 (regional indicators U+1F1EC U+1F1E7)
    // becomes ONE U+00A0, in every text node: paragraphs, list items, table
    // cells, facts values, figcaptions. It runs last so nothing above sees a
    // changed string (every test above uses `\s`, which matches U+00A0 anyway).
    // Rendering only: md_to_speech reads the markdown, not this plugin.
    visit(tree, 'text', (node) => {
      if (node.value.includes(GB_FLAG)) node.value = node.value.replace(GB_FLAG_SPACE_RE, `${GB_FLAG} `);
      // A straight quote followed by a bracket (the corpus's disclosed-insertion
      // convention, "[a]ny…) is a line-break opportunity in Chromium: measured
      // 24 Oct 2026, 97 of 858 instances split at 400px, quote at one line end and
      // bracket at the next. A WORD JOINER (U+2060) between them removes the break
      // and is invisible. Rendering only, as above.
      if (node.value.includes('"[')) node.value = node.value.replaceAll('"[', '"\u2060[');
    });
  };
}

// A CRISIS LINE NUMBER MUST NOT WRAP. Measured in a browser (W633): at 400px
// "1800 / 66 66 66" and "(1- / 866-APPELLE)", at 320px "0800 / 1111",
// "1-800- / 668-6868", "1-866-277- / 3553" and "116 / 123" — a split number is
// easy to misdial, in the one box meant for someone in crisis. Scoped to the
// crisis callout only (identified by its opening line, so no other text on the
// site stops wrapping): every digit run with an internal space or hyphen, and
// every vanity form ("1-866-APPELLE"), gets `<span class="nowrap">`. The words
// are unchanged; rendering only — md_to_speech reads the markdown.
const CRISIS_RE = /^\s*If you are thinking about harming yourself\b[^]*\bsuicide\b/i;
const PHONE_RE = /\d+(?:[  -]\d+)+(?:-[A-Z]{3,})?|\d+(?:-\d+)*-[A-Z]{3,}/g;

function nowrapPhoneNumbers(root) {
  visit(root, 'text', (node, index, parent) => {
    if (!parent || index == null || hasClass(parent, 'nowrap')) return;
    const value = node.value;
    PHONE_RE.lastIndex = 0;
    const parts = [];
    let last = 0;
    for (const m of value.matchAll(PHONE_RE)) {
      if (m.index > last) parts.push({ type: 'text', value: value.slice(last, m.index) });
      parts.push(inline('span', { class: 'nowrap' }, [{ type: 'text', value: m[0] }]));
      last = m.index + m[0].length;
    }
    if (!parts.length) return;
    if (last < value.length) parts.push({ type: 'text', value: value.slice(last) });
    parent.children.splice(index, 1, ...parts);
    return [SKIP, index + parts.length];
  });
}

const GB_FLAG = '\u{1F1EC}\u{1F1E7}';
const GB_FLAG_SPACE_RE = /\u{1F1EC}\u{1F1E7}\s+/gu;

// =========================================================================
// Readability features (owner-approved 19 October 2026). Rendering only:
// none of these changes a word of content, and every one degrades to the
// plain document — no class, no styling, nothing hidden.
// =========================================================================

/** Add a class to a node's rendered element, whichever property form it already uses. */
function addClass(node, cls) {
  node.data = node.data || {};
  const hp = (node.data.hProperties = node.data.hProperties || {});
  if (typeof hp.class === 'string') hp.class = `${hp.class} ${cls}`;
  else if (Array.isArray(hp.className)) hp.className = [...hp.className, cls];
  else if (typeof hp.className === 'string') hp.className = [hp.className, cls];
  else hp.className = [cls];
}

function hasClass(node, cls) {
  const hp = node?.data?.hProperties;
  if (!hp) return false;
  const raw = hp.class ?? hp.className ?? '';
  const list = Array.isArray(raw) ? raw : String(raw).split(/\s+/);
  return list.includes(cls);
}

// ------------------------------------------------------------- "In short"
//
// THE CONVENTION. A section summary is a paragraph that is the VERY NEXT block
// after an H2 or H3 heading and opens with the bold label `**In short:**`
// (the form `**In short**:` is accepted too). It renders as a one-line summary
// panel, and it is what the "Essentials" view shows for that section.
//
// Anywhere else — under an H4, or after a facts block, a diagram or another
// paragraph — it renders as an ordinary paragraph and the build prints a
// warning naming the file, so an author finds out at build time rather than by
// noticing that a summary is missing from the Essentials view.
const IN_SHORT_RE = /^In short:?$/i;

function inShortLabel(node) {
  if (node?.type !== 'paragraph' || node.data?.hName) return null;
  const first = node.children?.[0];
  if (first?.type !== 'strong') return null;
  const label = toText(first).trim();
  if (!IN_SHORT_RE.test(label)) return null;
  if (label.endsWith(':')) return first;
  const next = node.children[1];
  return next?.type === 'text' && /^\s*:/.test(next.value) ? first : null;
}

function markInShort(tree, file) {
  const kids = tree.children;
  for (let i = 0; i < kids.length; i += 1) {
    const label = inShortLabel(kids[i]);
    if (!label) continue;
    const prev = kids[i - 1];
    if (prev?.type === 'heading' && (prev.depth === 2 || prev.depth === 3)) {
      const p = kids[i];
      // `**In short**:` — fold the colon into the label so the two forms render alike.
      if (!toText(label).trim().endsWith(':')) {
        p.children[1].value = p.children[1].value.replace(/^\s*:/, '');
        label.children.push({ type: 'text', value: ':' });
      }
      addClass(p, 'in-short');
      addClass(label, 'in-short__label');
    } else {
      const where = String(file?.path ?? file?.data?.astro?.frontmatter?.__id ?? 'a document');
      console.warn(
        `[remark-corpus] "In short:" paragraph not directly under an H2/H3 in ${where}` +
        `${kids[i].position ? ` (line ${kids[i].position.start.line})` : ''}; ` +
        'rendered as ordinary prose.');
    }
  }
}

// ----------------------------------------------------------- "What it costs"
//
// The corpus prices a section's fouls under a bold lead `**What it costs…**` —
// 180-odd of them, measured in content/ on 19 October 2026, in three shapes: the
// label alone as a paragraph; the label opening a paragraph of prose; the label
// opening a LIST ITEM. All three get the same treatment: the LABEL (the leading
// strong run) is set as a muted small-caps label. Nothing else is touched.
//
// ⚠️ ONLY THE LABEL, NEVER A FRAME AROUND THE BLOCK. The first version drew a left
// rule round "the label plus the list it introduces". A site review (19 Oct 2026)
// found the frame routinely ENDED PARTWAY THROUGH THE PRICE LIST — the next
// paragraph went on pricing the same act in other books, outside the frame — so
// the framed part read as the complete price. That undersells the cost, which is
// the dangerous direction. A label makes no claim about where the block ends.
//
// If the owner wants a frame back, the two honest ways to bound it are:
//   1. extend it to the next heading or `---` (measured: a third of labels are
//      followed by further prose before the heading, and in some documents that
//      prose is the next TACTICAL point, so this frames non-tariff text); or
//   2. a content-side end marker that authors place, so the boundary is a claim
//      someone made and a reviewer can check — not a guess by this plugin.
// Either is the owner's call, not a rendering decision.
//
// ⚠️ It stays calmer than the warning panel: no background, no amber.
// `.warn-inline` runs after the label keep their own amber treatment.
const COSTS_RE = /^What it costs\b/;

function costsLabel(node) {
  if (node?.type !== 'paragraph' || node.data?.hName) return null;
  const first = node.children?.[0];
  return first?.type === 'strong' && COSTS_RE.test(toText(first).trim()) ? first : null;
}

function markCosts(children) {
  visit({ type: 'root', children }, 'paragraph', (node) => {
    const label = costsLabel(node);
    if (label) addClass(label, 'costs__label');
  });
}

// ------------------------------------------------------------ Essentials
//
// Marks the top-level blocks the "Essentials" view keeps, with the class `ess`:
// the Key focus and Key Takeaways sections whole, and every "In short" line with
// its heading (and, for an H3, the H2 above it, so the line is never orphaned
// from its context). The view itself is CSS plus a few lines of script; with no
// script nothing reads these classes and the whole page shows.
const KEY_SECTION_RE = /^key (focus|takeaways)$/i;

function markEssentials(children) {
  let inKey = false;
  let h2 = -1;
  const keep = new Set();
  children.forEach((node, i) => {
    if (node.type === 'heading' && node.depth <= 2) {
      inKey = KEY_SECTION_RE.test(toText(node).trim());
      h2 = i;
    } else if (node.type === 'thematicBreak' || node.data?.hName === 'details' ||
               hasClass(node, 'verification-notes')) {
      // A section ends at a rule, and the trailer is never part of one.
      inKey = false;
      return;
    }
    if (inKey) keep.add(i);
    if (hasClass(node, 'in-short')) {
      keep.add(i);
      keep.add(i - 1);
      if (children[i - 1]?.depth === 3 && h2 !== -1) keep.add(h2);
    }
  });
  for (const i of keep) {
    if (children[i] && children[i].type !== 'html') addClass(children[i], 'ess');
  }
}

// ------------------------------------------------------------ reading time
//
// Prose words a reader sees, at 230 a minute. EXCLUDED: ```facts blocks, tables,
// the Sources trailer and the verification notes (both forms), code, raw HTML
// (which is where a diagram's SVG lives — its <title>/<desc> are not read on
// screen). Diagram captions ARE counted: they are visible teaching sentences.
const WPM = 230;

function countWords(node) {
  if (!node) return 0;
  if (['table', 'code', 'html', 'image', 'imageReference', 'definition'].includes(node.type)) return 0;
  if (node.data?.hName === 'dl' || node.data?.hName === 'details') return 0;
  if (hasClass(node, 'verification-notes')) return 0;
  if (typeof node.value === 'string') {
    return node.value.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  }
  return (node.children ?? []).reduce((n, c) => n + countWords(c), 0);
}

function recordReadingTime(children, file) {
  let words = 0;
  let essWords = 0;
  for (const node of children) {
    const n = countWords(node);
    words += n;
    if (hasClass(node, 'ess')) essWords += n;
  }
  if (!file.data) return;
  file.data.astro = file.data.astro || {};
  file.data.astro.frontmatter = file.data.astro.frontmatter || {};
  file.data.astro.frontmatter.readingTime = {
    words,
    minutes: Math.max(1, Math.round(words / WPM)),
    essentialsWords: essWords,
    essentialsMinutes: Math.max(1, Math.round(essWords / WPM)),
    // The Essentials note names "section summaries" only when this page has one.
    hasInShort: children.some((n) => hasClass(n, 'in-short')),
  };
}

// ------------------------------------------------------------ glossary terms
//
// ONE DOCUMENT ONLY: foundation/language_and_glossary.md, its `## Glossary`
// section, and nothing else on the site. Each entry there is a paragraph that
// opens with the term in bold and then " — ", optionally with a parenthesis
// between them: "(also **x**)" or a qualifier such as "(the goalkeeper's)". This
// pass gives each entry paragraph a stable, readable anchor — `#term-half-wall` —
// so a definition can be linked to and quoted on its own, and
// records the entries in the page's frontmatter for `[...slug].astro` to emit as
// a DefinedTermSet.
//
// NOTHING IS WRITTEN HERE. The name is the bold run's own text; the description
// is the rest of that same paragraph after the dash, flattened to the text the
// page shows; an alternate name only where the entry itself says "(also …)".
// Continuation paragraphs of a long entry are not added — the description is the
// definition paragraph, not the rule detail that follows it.
//
// The anchor is derived from the term, not its position, so it survives entries
// being added or reordered. ⚠️ Renaming a term moves its anchor. A duplicate
// anchor THROWS rather than being suffixed: a silently renumbered anchor is a
// broken inbound link that no check would see.
const GLOSSARY_DOC_RE = /(^|[\\/])foundation[\\/]language_and_glossary(\.md)?$/;
// The parenthesis is an alternate name only when it says "also"; "(the goalkeeper's)"
// qualifies the term and is not another name for it.
const TERM_DASH_RE = /^\s*(?:\((?:also ([^)]*)|[^)]*)\)\s*)?—\s*/;

function termSlug(name) {
  return 'term-' + name
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function markGlossaryTerms(children, file) {
  const here = String(file?.data?.astro?.frontmatter?.__id ?? file?.path ?? '');
  if (!GLOSSARY_DOC_RE.test(here)) return;
  const start = children.findIndex(
    (n) => n.type === 'heading' && n.depth === 2 && toText(n).trim() === 'Glossary',
  );
  if (start === -1) return;
  const terms = [];
  const seen = new Set();
  for (let i = start + 1; i < children.length; i++) {
    const node = children[i];
    if (node.type === 'heading' && node.depth <= 2) break;
    if (node.type !== 'paragraph' || node.children?.[0]?.type !== 'strong') continue;
    const name = toText(node.children[0]).trim();
    // A term is a short name. A long bold run opening a paragraph is the first
    // sentence of a continuation paragraph ("**"Screen!" from your goalie means
    // move…** —"), not an entry.
    if (!name || name.length > 40) continue;
    const rest = node.children.slice(1).map(toText).join('');
    const m = rest.match(TERM_DASH_RE);
    if (!m) continue;
    const description = rest.slice(m[0].length).trim();
    if (!description) continue;
    const id = termSlug(name);
    if (id === 'term-' || seen.has(id)) {
      throw new Error(`remark-corpus: glossary term "${name}" gives anchor #${id}, which is empty or already used on this page.`);
    }
    seen.add(id);
    node.data = node.data || {};
    node.data.hProperties = { ...(node.data.hProperties || {}), id };
    const term = { id, name, description };
    if (m[1]) term.alternateName = m[1].replace(/\*\*/g, '').trim();
    terms.push(term);
  }
  if (!terms.length || !file.data) return;
  file.data.astro = file.data.astro || {};
  file.data.astro.frontmatter = file.data.astro.frontmatter || {};
  file.data.astro.frontmatter.glossaryTerms = terms;
}
