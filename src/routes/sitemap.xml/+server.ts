import { careerTracks } from '$lib/content/jobs';
import { technicalModules, softSkillsModules } from '$lib/content/modules';

export const prerender = true;

const siteUrl = 'https://www.progeta.in';

export async function GET() {
  const pages = [
    '',
    '/about',
    '/dpdp',
    '/ai-cybersecurity',
    '/launchpad',
    '/selfos',
    '/innercircle',
    '/workshops',
    '/events',
    '/intel',
    '/community',
    '/pricing',
    '/verify',
    '/contact',
    '/resources',
    '/resources/games',
    '/resources/glossary',
    '/legal',
    '/legal/privacy-policy',
    '/legal/terms-of-service',
    '/legal/cookie-policy',
    '/legal/disclaimer'
  ];

  const subjectUrls = careerTracks.map((t) => `/launchpad/${t.slug ?? t.id}`);
  const techModuleUrls = technicalModules.map((m) => `/modules/technical/${m.id}`);
  const profModuleUrls = softSkillsModules.map((m) => `/modules/soft_skills/${m.id}`);

  const allPages = Array.from(
    new Set([...pages, ...subjectUrls, ...techModuleUrls, ...profModuleUrls])
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${siteUrl}${page}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=0, s-maxage=3600'
    }
  });
}
