import type { APIRoute, GetStaticPaths } from 'astro';
import { transcriptFiles } from '../../lib/podcast-transcripts';

/**
 * Serves each PROVEN episode transcript as plain text, at /transcripts/<slug>.txt.
 * Which episodes have one, and why the rest do not, is in src/lib/podcast-transcripts.ts.
 * The bytes are served exactly as pinned there; nothing is added or reformatted.
 */
export const getStaticPaths: GetStaticPaths = () =>
  transcriptFiles().map(({ slug, text }) => ({ params: { slug }, props: { text } }));

export const GET: APIRoute = ({ props }) =>
  new Response(props.text as string, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
