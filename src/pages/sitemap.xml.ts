import { languages, url, type Lang, type Page } from '../i18n/ui';

const site = 'https://www.savalldesonmacia.com';
const pages: Page[] = ['home', 'plan', 'gallery', 'location', 'contact', 'legal'];

export function GET() {
  const urls = (Object.keys(languages) as Lang[]).flatMap((l) => pages.map((p) => `${site}${url(l, p)}`));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
