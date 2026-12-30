import fs from 'node:fs';
import path from 'node:path';

const HOST = 'mateusszczepanski.com.br';
const KEY = 'c4a9e7b2d1f8403a9b6e2c5f8a1d7e34';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function extractUrlsFromSitemap(sitemapPath) {
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`Sitemap not found at ${sitemapPath}. Run "npm run build" first.`);
  }
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const urls = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    if (match[1]) urls.push(match[1].trim());
  }
  return Array.from(new Set(urls));
}

async function main() {
  const cliUrls = process.argv.slice(2).filter((arg) => arg.startsWith('https://'));
  const sitemapPath = path.join(process.cwd(), 'dist', 'sitemap.xml');
  const urlList = cliUrls.length > 0 ? cliUrls : extractUrlsFromSitemap(sitemapPath);

  if (urlList.length === 0) {
    throw new Error('No URLs found to submit to IndexNow.');
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`Submitting ${urlList.length} URL(s) to IndexNow (${ENDPOINT})...`);
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status}${text ? ` — ${text}` : ''}`);
  if (!res.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
