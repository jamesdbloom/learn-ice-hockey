#!/usr/bin/env node
/**
 * Extracts per-document metadata from the corpus in ../content and writes
 * src/data/docs-meta.json.
 *
 * The corpus has no frontmatter — every document is plain markdown that opens
 * with an H1, a `> **Rule set:** / **Related:**` blockquote and an `## Overview`.
 * This script reads those conventions so the site can build titles, meta
 * descriptions, Open Graph tags and navigation without touching content/.
 *
 * It is deliberately strict: if a document does not follow the corpus
 * conventions, or if a file is missing from src/data/structure.json, the
 * script exits non-zero and the build stops.
 */

import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(HERE, '..');
const CONTENT_ROOT = path.resolve(SITE_ROOT, '..', 'content');
const OUT_FILE = path.join(SITE_ROOT, 'src', 'data', 'docs-meta.json');
const STRUCTURE_FILE = path.join(SITE_ROOT, 'src', 'data', 'structure.json');

const MAX_DESCRIPTION = 185;
// The <meta name="description"> copy only. Google cuts a search snippet at roughly
// 155-160 characters, so a longer description ends in its "…" on the results page.
// A description that already fits (the 185 cut often ends at a sentence) is kept
// whole; only a longer one is cut, to 155. The cards, the feeds and the share images keep the 185 text, which reads
// better on a tile than a sentence cut short.
const MAX_META_DESCRIPTION = 155;
const META_FITS = 160;
// A cut at a sentence end must keep most of the snippet. At the 185 cap's default of
// half, a 155 cut could fall back to the first sentence alone and leave an 80-character
// snippet that drops what the page is for.
const META_SENTENCE_FLOOR = 0.7;

const errors = [];
const warnings = [];

/** Recursively collect markdown files under content/. */
async function collectMarkdown(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...(await collectMarkdown(full, base)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(path.relative(base, full));
    }
  }
  return out.sort();
}

/** Strip inline markdown down to readable plain text. */
function toPlainText(md) {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(?<!\*)\*(?!\s)([^*]+?)\*/g, '$1')
    .replace(/[⚠️✅❌→←]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Trim to a sentence or word boundary, so that the returned string — including
 * the ellipsis when one is added — is never longer than `max` characters.
 *
 * The ellipsis has to be budgeted for, not appended afterwards. The first
 * version searched a window of `max + 1` characters, cut at the last space in
 * it, and then added '…' to whatever it found. When that space fell at index
 * `max` the cut was already `max` characters long and the ellipsis pushed the
 * result to `max + 1`: foundation/uk_rules shipped a 186-character meta
 * description against a declared limit of 185.
 */
function truncate(text, max = MAX_DESCRIPTION, sentenceFloor = 0.5) {
  if (text.length <= max) return text;

  // A sentence boundary ends the description cleanly and takes no ellipsis, so
  // it may use the whole budget. '. ' is two characters, so the '.' itself can
  // sit no later than index max - 1 and the cut is at most `max` long.
  const window = text.slice(0, max + 1);
  const sentenceEnd = Math.max(
    window.lastIndexOf('. '),
    window.lastIndexOf('? '),
    window.lastIndexOf('! '),
  );
  if (sentenceEnd > max * sentenceFloor) return window.slice(0, sentenceEnd + 1).trim();

  // A word boundary does take an ellipsis, so it gets one character less to
  // work with: search only the first `max - 1` characters, and fall back to a
  // hard cut at the same length when there is no space to break on.
  const budget = max - 1;
  const clip = text.slice(0, budget);
  const space = clip.lastIndexOf(' ');
  return `${clip.slice(0, space > 0 ? space : budget).trim()}…`;
}

/** Group a markdown source into blank-line-separated blocks, ignoring tables. */
function blocks(source) {
  return source
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);
}

function extract(id, source) {
  const lines = source.split('\n');

  // --- Title: the single H1 on the first line -----------------------------
  const h1 = lines.find((l) => /^#\s+\S/.test(l));
  if (!h1) errors.push(`${id}: no H1 heading found`);
  const title = h1 ? h1.replace(/^#\s+/, '').trim() : id;

  // --- Header blockquote --------------------------------------------------
  const headerBlock = blocks(source).find((b) => /^>\s*\*\*Rule set:\*\*/.test(b));
  if (!headerBlock) errors.push(`${id}: no "> **Rule set:**" header blockquote`);
  const headerText = headerBlock
    ? headerBlock
        .split('\n')
        .map((l) => l.replace(/^>\s?/, ''))
        .join('\n')
    : '';

  const relatedLine = headerText
    .split(/\n\s*\n/)
    .find((p) => /^\*\*Related:\*\*/.test(p.trim()));
  const related = [];
  if (relatedLine) {
    const re = /\[([^\]]+)\]\(([^)]+)\)/g;
    let m;
    while ((m = re.exec(relatedLine)) !== null) {
      related.push({ text: m[1], href: m[2] });
    }
  } else {
    warnings.push(`${id}: header blockquote has no "**Related:**" line`);
  }

  // --- Description: first paragraph of the Overview -----------------------
  const overviewIdx = lines.findIndex((l) => /^##\s+Overview\s*$/i.test(l));
  let description = '';
  let metaDescription = '';
  // The untruncated opening paragraph, kept only when `description` had to be cut
  // mid-sentence (it ends in '…'), so /llms.txt can quote whole sentences instead.
  let lead;
  if (overviewIdx === -1) {
    warnings.push(`${id}: no "## Overview" section — falling back to first paragraph`);
  }
  const after = lines.slice(overviewIdx === -1 ? 1 : overviewIdx + 1);
  //
  // The ``` exclusion is load-bearing. Every teaching section now opens with a
  // ```facts block, so on most documents the first block after `## Overview` is
  // that fence — and without this the extractor took it as the description,
  // putting "``facts Key: You are the engine of your line…" into the card
  // tiles, the meta description and the Open Graph tags.
  //
  // The `![` exclusion is load-bearing for the same reason as the fence, and it
  // was added the day the corpus started putting diagrams at the head of a
  // section. A marker is not a heading, quote, table, rule or fence, so it was
  // selected as the description paragraph, `toPlainText` reduced it to the empty
  // string, and the build FAILED with "could not derive a description" — after
  // `clean:cache` had already deleted `dist`. It hit one document first
  // (positions/defender.md, the Overview-diagram pilot) and would hit every
  // document as that pilot is rolled out to the other thirty.
  const paragraph = blocks(after.join('\n')).find(
    (b) =>
      !b.startsWith('#') &&
      !b.startsWith('>') &&
      !b.startsWith('|') &&
      !b.startsWith('---') &&
      !b.startsWith('![') &&
      !b.startsWith('```'),
  );
  if (paragraph) {
    const plain = toPlainText(paragraph);
    description = truncate(plain);
    if (description.endsWith('…')) lead = plain;
    metaDescription =
      description.length <= META_FITS
        ? description
        : truncate(plain, MAX_META_DESCRIPTION, META_SENTENCE_FLOOR);
  }
  if (!description) errors.push(`${id}: could not derive a description`);

  // --- Structural sanity checks on the document footer --------------------
  const all = blocks(source);
  const sourcesIdx = all.findIndex((b) => /^\*Sources\s*[—-]/.test(b));
  if (sourcesIdx === -1) warnings.push(`${id}: no "*Sources — retrieved …*" footer paragraph`);

  const hasCommonMistakes = /^##\s+Common Mistakes\s*$/im.test(source);
  const hasKeyTakeaways = /^##\s+Key Takeaways\s*$/im.test(source);
  if (!hasCommonMistakes) warnings.push(`${id}: no "## Common Mistakes" section`);
  if (!hasKeyTakeaways) warnings.push(`${id}: no "## Key Takeaways" section`);

  // Mirror the footer split performed by src/plugins/remark-corpus.mjs, and
  // warn if it would file a citation under "verification notes" or leave a
  // document with no citations at all.
  if (sourcesIdx !== -1) {
    const NOTE_START =
      /^\s*\**\s*(verification note|unverified|could not be verified|rules verified|note on|methodology note|correction|•)/i;
    const CITATION = /^\*[^*:]{1,70}:\s*\[/;
    let inNote = false;
    let citations = 0;
    let misfiled = 0;
    for (const block of all.slice(sourcesIdx + 1)) {
      if (NOTE_START.test(block)) inNote = true;
      else if (inNote && (block.startsWith('- ') || /^\s*\**\s*•/.test(block))) {
        /* continuation of the note */
      } else inNote = false;

      if (CITATION.test(block)) {
        if (inNote) misfiled += 1;
        else citations += 1;
      }
    }
    if (misfiled) {
      warnings.push(
        `${id}: ${misfiled} citation paragraph(s) will render inside the verification notes ` +
          `block rather than under Sources`,
      );
    }
    if (!citations) warnings.push(`${id}: no citation paragraphs found under Sources`);
  }

  return { id, title, description, metaDescription, ...(lead ? { lead } : {}), related };
}

/**
 * When each document last changed, read from git history: the committer date of
 * the newest commit that touched `content/<id>.md`. It becomes `dateModified` in
 * the Article JSON-LD and `<lastmod>` in the sitemap.
 *
 * ⚠️ RETURNS AN EMPTY MAP RATHER THAN A WRONG DATE, and the shallow-clone case is
 * the reason this function exists in this shape. `actions/checkout` defaults to a
 * depth-1 clone, where the only commit there is is HEAD — so every document would
 * be stamped with the date of whatever commit was deployed, and every deploy would
 * tell search engines that all of them had just changed. That is a fabricated date
 * with a plausible face. The deploy job asks for full history (`fetch-depth: 0`),
 * but a build that cannot prove it has it emits no date at all: no git, not a
 * repository, or `--is-shallow-repository` anything but "false" all mean absent.
 *
 * Never the build clock and never the file's mtime: a checkout sets every mtime to
 * the moment of the clone, which is the same fabrication by another route.
 *
 * Committer date, not author date: it is when the change landed on the branch
 * that deploys, which is the nearer of the two to when a reader could see it.
 *
 * No `datePublished`. A first-commit date is not a publication date here: several
 * documents were committed before the site that publishes them existed, and some
 * were created by splitting or moving an older file, which `--follow` reports
 * inconsistently. An absent date is honest; an unreliable one is a claim.
 *
 * A document with uncommitted edits keeps its last COMMITTED date. Only a clean
 * checkout is ever deployed, so that is correct where it matters.
 */
function gitLastModified() {
  const dates = new Map();
  const git = (...args) =>
    execFileSync('git', args, { cwd: CONTENT_ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
  let top;
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') {
      warnings.push('git history is shallow or unavailable — no document dates emitted');
      return dates;
    }
    top = git('rev-parse', '--show-toplevel').trim();
  } catch {
    warnings.push('git is unavailable or this is not a repository — no document dates emitted');
    return dates;
  }
  const prefix = path.relative(top, CONTENT_ROOT).split(path.sep).join('/') + '/';
  // Newest first, so the first time a path appears is its latest change. `-z` keeps
  // paths unquoted; `--no-renames` makes a renamed file count as changed at the
  // rename, which is when its URL's content last moved.
  let out;
  try {
    out = git('log', '-z', '--no-renames', '--format=%x01%cI', '--name-only', '--', '.');
  } catch {
    warnings.push('git log failed — no document dates emitted');
    return dates;
  }
  let date = null;
  for (const token of out.split('\0')) {
    let t = token.replace(/^\n+/, '');
    if (t.startsWith('\x01')) {
      const nl = t.indexOf('\n');
      date = (nl === -1 ? t.slice(1) : t.slice(1, nl)).trim();
      t = nl === -1 ? '' : t.slice(nl + 1).replace(/^\n+/, '');
    }
    if (!t || !date || !t.startsWith(prefix) || !t.endsWith('.md')) continue;
    const id = t.slice(prefix.length, -3);
    if (!dates.has(id)) dates.set(id, date);
  }
  return dates;
}

async function main() {
  if (!existsSync(CONTENT_ROOT)) {
    console.error(`extract-meta: content directory not found at ${CONTENT_ROOT}`);
    process.exit(1);
  }

  const files = await collectMarkdown(CONTENT_ROOT);
  const docs = {};
  const modified = gitLastModified();

  for (const rel of files) {
    const id = rel.replace(/\.md$/, '').split(path.sep).join('/');
    const source = await readFile(path.join(CONTENT_ROOT, rel), 'utf8');
    docs[id] = extract(id, source);
    // Absent, not null, when unknown: consumers test for the key.
    if (modified.has(id)) docs[id].dateModified = modified.get(id);
  }

  // --- Cross-check against the declared reading order ---------------------
  const structure = JSON.parse(await readFile(STRUCTURE_FILE, 'utf8'));
  const declared = structure.layers.flatMap((l) => l.docs);
  const seen = new Set();
  for (const id of declared) {
    if (seen.has(id)) errors.push(`structure.json: "${id}" is listed more than once`);
    seen.add(id);
    if (!docs[id]) errors.push(`structure.json: "${id}" has no matching file in content/`);
  }
  for (const id of Object.keys(docs)) {
    if (!seen.has(id)) {
      errors.push(`content/${id}.md is not listed in src/data/structure.json — add it to a layer`);
    }
  }

  for (const w of warnings) console.warn(`  warn  ${w}`);
  if (errors.length) {
    for (const e of errors) console.error(`  ERROR ${e}`);
    console.error(`\nextract-meta: ${errors.length} error(s). Aborting.`);
    process.exit(1);
  }

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(
    OUT_FILE,
    `${JSON.stringify(
      {
        generated: 'by scripts/extract-meta.mjs — do not edit',
        count: Object.keys(docs).length,
        docs,
      },
      null,
      2,
    )}\n`,
  );

  console.log(
    `extract-meta: ${Object.keys(docs).length} documents, ${warnings.length} warning(s) → src/data/docs-meta.json`,
  );
}

await main();
