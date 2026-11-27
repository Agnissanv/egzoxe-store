// Plan du site pour Google (toutes les pages FR et EN).
import type { APIRoute } from 'astro';
import { getProducts } from '../lib/catalog';
import { getPosts, postPath } from '../lib/blog';
import { productPath, route, ROUTES, type RouteKey } from '../lib/routes';
import { LANGS } from '../lib/i18n';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://egzoxe.com');
  const paths: string[] = [];
  for (const lang of LANGS) {
    for (const key of Object.keys(ROUTES) as RouteKey[]) if (key !== 'cart') paths.push(route(key, lang));
    for (const p of await getProducts()) paths.push(productPath(p.data.slug, lang));
    for (const post of await getPosts(lang)) paths.push(postPath(post.data.slug, lang));
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
