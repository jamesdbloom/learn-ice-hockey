import type { APIRoute } from 'astro';
import { LAYERS, READING_ORDER } from '../data/nav';
import { BASICS_PATH } from '../data/podcast';
import { AUDIO_ENABLED } from '../consts';

/** Hand-rolled so the site keeps exactly one production dependency. */
export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('http://localhost/')).origin;
  // /offline/ is deliberately absent — it is a service-worker fallback, not a
  // page anyone should reach from a search result. /search/ is absent too: it is an
  // empty box until JavaScript runs, and both pages carry noindex.
  // The section hubs are listed before the documents they contain. They are
  // real pages now (src/pages/[layer]/index.astro); while they were not, a
  // sitemap naming them would have been advertising 404s to a crawler.
  // Driven off LAYERS rather than a list, so a merged or renamed layer leaves
  // the sitemap automatically — which is what you want, because the URL it
  // leaves behind becomes a redirect, and a redirect must never be sitemapped.
  // `<lastmod>` only for a document, and only when extract-meta.mjs read a date from
  // git: never the build clock, and nothing for a page that is not one source file.
  const lastmod = new Map(
    READING_ORDER.flatMap((d) => {
      const date = (d as typeof d & { dateModified?: string }).dateModified;
      return date ? [[d.href, date] as const] : [];
    }),
  );
  const paths = [
    '/',
    '/downloads/',
    // The podcast's own landing page; it lists no episodes with the audio off.
    ...(AUDIO_ENABLED ? ['/podcast/'] : []),
    // The Basics listing page; with the audio switched off it lists no episodes.
    ...(AUDIO_ENABLED ? [BASICS_PATH] : []),
    ...LAYERS.map((l) => `/${l.id}/`),
    ...READING_ORDER.map((d) => d.href),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map((p) => {
    const date = lastmod.get(p);
    return `  <url><loc>${origin}${p}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
  })
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
