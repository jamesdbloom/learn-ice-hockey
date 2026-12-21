import type { APIRoute } from 'astro';
import { LAYERS } from '../data/nav';
import { BASICS_DESCRIPTION, BASICS_LABEL, BASICS_PATH } from '../data/podcast';
import { AUDIO_ENABLED, PODCAST_DESCRIPTION, SITE_DESCRIPTION, SITE_NAME } from '../consts';

/**
 * /llms.txt, after the llmstxt.org convention: an H1 naming the site, a blockquote
 * summary, then H2 sections of `- [title](url): description` links. It is for AI
 * assistants and answer engines that want a map of the site without crawling it.
 *
 * ⚠️ GENERATED, NEVER HAND-WRITTEN. Every section, title, link and description comes
 * from the same data the sitemap and the article RSS feed read — structure.json via
 * nav.ts for the order and grouping, docs-meta.json for each document's title and
 * description. A document added, renamed or moved between sections changes this file
 * on the next build with no edit here.
 *
 * ⚠️ IT MAKES NO CLAIM OF ITS OWN. The summary is SITE_DESCRIPTION; each section's
 * paragraph is that section's blurb from structure.json; each link's description is
 * the document's own description, verbatim except for two mechanical changes
 * (see `plain` and `wholeSentences` below). That field is itself capped near 180
 * characters with a trailing "…" by extract-meta.mjs, so a capped one is replaced
 * by whole sentences from its untruncated `lead` rather than ending mid-phrase.
 * The podcast lines use PODCAST_DESCRIPTION. Do not add prose
 * here: a sentence written in this file is a sentence no content review will read.
 *
 * Audio links follow the sitemap's rule: listed only while AUDIO_ENABLED is true.
 * No llms-full.txt, and robots.txt needs nothing — the convention defines no
 * robots directive for this file.
 */

/** A markdown link's text must not close the bracket early. */
function linkText(value: string): string {
  return value.replace(/[[\]]/g, (c) => `\\${c}`);
}

/** Keep each entry on one line, which is what the convention's list form expects. */
function oneLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/**
 * ⚠️ ASCII ONLY. A static build writes the file and drops the Response's
 * charset, and the deploy's `aws s3 sync` serves .txt as `text/plain` with no
 * charset, so a browser decodes it as windows-1252 and every em dash becomes
 * "â€”". Transliterate the punctuation the corpus uses, then refuse to build
 * rather than ship anything else that is not ASCII.
 */
function plain(value: string): string {
  const out = value
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u00a0\u2060]/g, ' ');
  const bad = out.match(/[^\x00-\x7f]/);
  if (bad) throw new Error(`llms.txt: non-ASCII character U+${bad[0].codePointAt(0)!.toString(16)} in "${out.slice(0, 80)}"`);
  return out;
}

/**
 * A description capped mid-phrase by extract-meta ("…") is replaced by whole
 * sentences from the untruncated opening paragraph (`lead`): the first sentence
 * always, then more while they fit in about 300 characters. Cutting at a comma
 * instead would have dropped "that is coaching experience, not a counted
 * figure" from Body Contact and Battles, which is a disclosure.
 */
function wholeSentences(description: string, lead?: string): string {
  const v = description.trim();
  if (!v.endsWith('\u2026') || !lead) return v;
  // Split only at a stop followed by whitespace and a capital or opening quote, so a
  // figure such as "1.27 seconds" or "Rule 41.1" is never broken in two.
  const sentences = lead.trim().split(/(?<=[.!?])\s+(?=[A-Z"'\u201c\u2018(])/);
  let out = sentences[0].trim();
  for (const s of sentences.slice(1)) {
    if ((out + ' ' + s.trim()).length > 300) break;
    out += ' ' + s.trim();
  }
  return out;
}

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('http://localhost/')).origin;
  const entry = (title: string, path: string, description: string, lead?: string) =>
    `- [${linkText(oneLine(title))}](${origin}${path}): ${oneLine(wholeSentences(description, lead))}`;

  const sections = LAYERS.map((layer) =>
    [
      `## ${oneLine(layer.title)}`,
      '',
      oneLine(layer.blurb),
      '',
      // The section blurb above already describes the section; a tagline such as
      // "Before everything else" read oddly as a link description, so this link has none.
      `- [${linkText(oneLine(layer.title))} (section overview)](${origin}/${layer.id}/)`,
      ...layer.docs.map((doc) => entry(doc.title, doc.href, doc.description, doc.lead)),
    ].join('\n'),
  );

  if (AUDIO_ENABLED) {
    sections.push(
      [
        '## Podcast',
        '',
        entry('Podcast', '/podcast/', PODCAST_DESCRIPTION),
        entry('Podcast feed (RSS)', '/feed/podcast.xml', 'The podcast\'s RSS feed, for subscribing in a podcast app.'),
        entry(BASICS_LABEL, BASICS_PATH, BASICS_DESCRIPTION),
      ].join('\n'),
    );
  }

  const body = `# ${SITE_NAME}

> ${oneLine(SITE_DESCRIPTION)}

${sections.join('\n\n')}
`;

  return new Response(plain(body), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
