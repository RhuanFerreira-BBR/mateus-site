import type { APIRoute } from 'astro';
import {
  absoluteUrl,
  getGuideAlternates,
  getPageAlternates,
  getServiceAlternates,
  GUIDE_ORDER,
  HREFLANG,
  LOCALES,
  SERVICE_ORDER,
  withBase,
  type AlternateLinks,
  type PageKey,
} from '../lib/urls';

const BUILD_DATE = new Date().toISOString().slice(0, 10);

function renderUrlEntry(
  loc: string,
  alternates: AlternateLinks,
  priority: string,
  site?: URL
): string {
  const xhtmlLinks = LOCALES.map(
    (lang) =>
      `    <xhtml:link rel="alternate" hreflang="${HREFLANG[lang]}" href="${absoluteUrl(alternates[lang], site)}" />`
  );
  xhtmlLinks.push(
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(alternates.en, site)}" />`
  );

  return [
    '  <url>',
    `    <loc>${absoluteUrl(loc, site)}</loc>`,
    ...xhtmlLinks,
    `    <lastmod>${BUILD_DATE}</lastmod>`,
    `    <changefreq>monthly</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
}

export const GET: APIRoute = ({ site }) => {
  const entries: string[] = [];
  const stylesheetHref = withBase('/sitemap.css');

  const pageOrder: { key: PageKey; priority: string }[] = [
    { key: 'home', priority: '1.0' },
    { key: 'about', priority: '0.8' },
    { key: 'glossary', priority: '0.8' },
    { key: 'faq', priority: '0.8' },
    { key: 'contact', priority: '0.8' },
    { key: 'privacy', priority: '0.3' },
  ];

  for (const page of pageOrder) {
    const alternates = getPageAlternates(page.key);
    for (const locale of LOCALES) {
      entries.push(renderUrlEntry(alternates[locale], alternates, page.priority, site));
    }
  }

  for (const service of SERVICE_ORDER) {
    const alternates = getServiceAlternates(service);
    for (const locale of LOCALES) {
      entries.push(renderUrlEntry(alternates[locale], alternates, '0.9', site));
    }
  }

  for (const guide of GUIDE_ORDER) {
    const alternates = getGuideAlternates(guide);
    for (const locale of LOCALES) {
      entries.push(renderUrlEntry(alternates[locale], alternates, '0.85', site));
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<?xml-stylesheet type="text/css" href="${stylesheetHref}"?>`,
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
