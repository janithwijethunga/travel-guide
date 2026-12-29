import { getCollection } from 'astro:content';

/** Every guide, most recently checked first. */
export async function allGuides() {
  const guides = await getCollection('guides');
  return guides.sort((a, b) => b.data.lastChecked.getTime() - a.data.lastChecked.getTime());
}
