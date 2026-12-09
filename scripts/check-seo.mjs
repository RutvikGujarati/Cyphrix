import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const origin = 'https://www.cyphrixtech.com';
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(locations.length, 15, 'All existing routes and seven service pages must be in the sitemap');
assert.equal(new Set(locations).size, locations.length, 'Sitemap URLs must be unique');
const sourceLocations = [...(await readFile('public/sitemap.xml', 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual([...sourceLocations].sort(), [...locations].sort(), 'Source and generated sitemaps must agree');
const titles = new Set();
const descriptions = new Set();
const htmlPages = new Map();
const textContent = value => value.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
for (const location of locations) {
  const url = new URL(location);
  assert.equal(url.origin, origin);
  const html = await readFile(`dist${url.pathname === '/' ? '' : url.pathname}/index.html`, 'utf8');
  htmlPages.set(url.pathname, html);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/g);
  assert.ok(title && title.length <= 70, `${location}: descriptive title`);
  assert.ok(!titles.has(title), `${location}: unique title`);
  titles.add(title);
  assert.equal(description?.length, 1, `${location}: exactly one description`);
  assert.ok(!descriptions.has(description[0]), `${location}: unique description`);
  descriptions.add(description[0]);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${location}: exactly one H1 in readable HTML`);
  assert.ok(html.includes(`<link rel="canonical" href="${location}"`), `${location}: canonical URL`);
  assert.ok(html.includes(`<meta property="og:url" content="${location}"`), `${location}: social URL`);
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"'), `${location}: social preview`);
  assert.ok(!/<meta[^>]+content="[^"]*noindex/.test(html), `${location}: indexable`);
  const schemaText = html.match(/<script id="site-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const schema = JSON.parse(schemaText);
  assert.equal(schema['@context'], 'https://schema.org');
  assert.ok(schema['@graph'].some(node => node['@type'] === 'Organization'));
  const breadcrumb = schema['@graph'].find(node => node['@type'] === 'BreadcrumbList');
  if (url.pathname !== '/') assert.ok(breadcrumb, `${location}: breadcrumb schema`);
  if (url.pathname.startsWith('/services/')) {
    assert.equal(breadcrumb.itemListElement.length, 3);
    const service = schema['@graph'].find(node => node['@type'] === 'Service');
    assert.equal(service?.url, location);
    assert.equal(textContent(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]), service.name, `${location}: schema matches visible service heading`);
    assert.equal([...html.matchAll(/<details>/g)].length, 3, `${location}: three readable FAQ entries`);
    assert.ok(html.includes('aria-label="Breadcrumb"'));
  }
}
const brokenLinks = new Set();
for (const [pathname, html] of htmlPages) {
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    const url = new URL(href, `${origin}${pathname}`);
    if (url.origin !== origin) continue;
    if (htmlPages.has(url.pathname)) {
      if (url.hash) {
        const id = decodeURIComponent(url.hash.slice(1));
        if (!htmlPages.get(url.pathname).includes(`id="${id}"`)) brokenLinks.add(`${pathname}: ${href}`);
      }
      continue;
    }
    const target = resolve('dist', `.${decodeURIComponent(url.pathname)}`);
    try { assert.ok((await stat(target)).isFile()); }
    catch { brokenLinks.add(`${pathname}: ${href}`); }
  }
}
assert.deepEqual([...brokenLinks], [], 'All static internal links and anchors must resolve');
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok(!robots.includes('Disallow: /\n'));
assert.ok(!/<script[^>]+src=/.test(htmlPages.get('/')), 'Keep the homepage free of external JavaScript requests');
console.log(`SEO checks passed for ${locations.length} static pages: metadata, headings, schema, sitemaps, robots and internal links.`);
