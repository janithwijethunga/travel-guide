import { allGuides } from '../lib/guides';
import { rates } from '../data/rates';
import { site } from '../site.config';

/** Lists only finished pages. Drafts are left out until they are marked as verified. */
export async function GET() {
  const guides = (await allGuides()).filter((g) => g.data.verified);
  const pages: { path: string; lastmod?: string }[] = [
    ...(rates.verified ? [{ path: '/' }, { path: '/trip-budget/', lastmod: rates.lastChecked ?? undefined }] : []),
    ...(guides.length ? [{ path: '/guides/' }] : []),
    { path: '/about/' },
    ...guides.map((g) => ({ path: `/guides/${g.id}/`, lastmod: g.data.lastChecked.toISOString().slice(0, 10) })),
  ];
  const urls = pages
    .map((p) => `<url><loc>${new URL(p.path, site.url).href}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''}</url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
