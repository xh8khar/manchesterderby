import type { APIRoute } from 'astro';
import { config } from '../config';
import { ARTICLES } from '../lib/articles';
import { matchSlug } from '../lib/match-slug';
import { getAllMatches } from '../lib/server-data';

const SITE = config.site.url.replace(/\/$/, '');

const pageFiles = Object.keys(import.meta.glob('/src/pages/**/*.astro'));

function pageUrl(file: string): string | null {
  let path = file.replace('/src/pages', '').replace(/\.astro$/, '');
  if (path.includes('[') || path.endsWith('/404')) return null;
  if (path.endsWith('/index')) path = path.slice(0, -'/index'.length) || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  if (!path.endsWith('/')) path += '/';
  return path;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = async () => {
  const staticUrls = new Set<string>();
  for (const file of pageFiles) {
    const url = pageUrl(file);
    if (url) staticUrls.add(url);
  }
  for (const article of ARTICLES) {
    staticUrls.add(`/articles/${article.slug}/`);
  }

  const matches = await getAllMatches();
  const matchSlugs = new Set<string>();
  for (const match of matches) {
    if (match?.home && match?.away && match.kickoff_utc) matchSlugs.add(matchSlug(match));
  }

  const urls = [
    ...[...staticUrls].sort().map((path) => `${SITE}${path}`),
    ...[...matchSlugs].sort().map((slug) => `${SITE}/matches/${slug}/`)
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
