import { getCollection } from 'astro:content';

// A single source of truth for both article listings and article pages.
// Drafts are excluded from all public routes, including preview builds.
export async function getPublishedEntries() {
  const entries = await getCollection('articles', ({ data }) => data.draft !== true);
  return entries.sort((a, b) => {
    const dateA = a.data.date ? new Date(a.data.date).getTime() : 0;
    const dateB = b.data.date ? new Date(b.data.date).getTime() : 0;
    return dateB - dateA;
  });
}

export function toArticleCard(entry) {
  const data = entry.data;
  return {
    slug: entry.id,
    title: data.title,
    excerpt: data.description || '',
    author: data.author || 'Cinecult Magazine',
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : '',
    category: data.category,
    era: Array.isArray(data.era)
  ? data.era
  : data.era ? [data.era] : [],
    cover: data.cover || '',
  };
}

export async function getPublishedArticles() {
  return (await getPublishedEntries()).map(toArticleCard);
}
