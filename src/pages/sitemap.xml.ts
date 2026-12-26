import type { APIRoute } from 'astro';
import { config } from '../config';
import { ARTICLES } from '../lib/articles';
import { RECORDS_NAV, recordHref } from '../lib/records-nav';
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
  for (const item of RECORDS_NAV) {
    staticUrls.add(recordHref(item.slug));
  }

  const matches = await getAllMatches();
  const matchSlugs = new Set<string>();
  for (const match of matches) {
    if (match?.home && match?.away && match.kickoff_utc) matchSlugs.add(matchSlug(match));
  }

  const lastmod = new Date().toISOString().slice(0, 10);

  const priorityFor = (path: string): string => {
    if (path === '/') return '1.0';
    if (path === '/next-derby/' || path === '/records/') return '0.9';
    if (path.startsWith('/records/') || path === '/articles/' || path === '/history/') return '0.8';
    if (path.startsWith('/articles/') || path === '/past-matches/' || path === '/man-city/' || path === '/man-united/') return '0.7';
    return '0.5';
  };

  const urlEntries = [
    ...[...staticUrls].sort().map((path) => ({
      loc: `${SITE}${path}`,
      priority: priorityFor(path)
    })),
    ...[...matchSlugs].sort().map((slug) => ({
      loc: `${SITE}/matches/${slug}/`,
      priority: '0.6'
    }))
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.map((entry) => `  <url><loc>${escapeXml(entry.loc)}</loc><lastmod>${lastmod}</lastmod><priority>${entry.priority}</priority></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
