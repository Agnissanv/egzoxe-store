import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';
import { ROUTES, withBase } from './routes';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(lang: Lang): Promise<Post[]> {
  return (await getCollection('blog')).filter((p) => p.data.lang === lang);
}

export function postPath(slug: string, lang: Lang): string {
  return withBase(`${ROUTES.blog[lang]}${slug}/`);
}

/** Adresse de l'article dans l'autre langue (ou la liste du blog s'il n'est pas traduit). */
export async function translationPath(post: Post): Promise<string> {
  const other: Lang = post.data.lang === 'fr' ? 'en' : 'fr';
  const all = await getCollection('blog');
  const match = all.find(
    (p) =>
      p.data.lang === other && (p.data.slug === post.data.translationOf || p.data.translationOf === post.data.slug),
  );
  return match ? postPath(match.data.slug, other) : withBase(ROUTES.blog[other]);
}
