import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const origin = 'https://www.cyphrixtech.com';
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
  const body = await response.text(); // Drain every response so the process exits cleanly.
  return { response, body };
}
const { response: sitemapResponse, body: sitemap } = await request(`${origin}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(locations.length, 15);
for (let i = 0; i < locations.length; i += 5) {
  await Promise.all(locations.slice(i, i + 5).map(async location => {
    const { response, body } = await request(location);
    const path = new URL(location).pathname;
    assert.equal(response.status, 200, `${path}: available`);
    assert.ok(!response.headers.get('x-robots-tag')?.includes('noindex'), `${path}: indexable`);
    assert.ok(body.includes(`<link rel="canonical" href="${location}"`), `${path}: canonical`);
    const built = await readFile(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
    assert.equal(body.match(/<title>(.*?)<\/title>/)?.[1], built.match(/<title>(.*?)<\/title>/)?.[1], `${path}: deployed metadata`);
    let previous = 0;
    for (const heading of body.matchAll(/<h([1-6])\b/g)) {
      assert.ok(+heading[1] <= previous + 1, `${path}: heading order`);
      previous = +heading[1];
    }
    if (path === '/services') {
      assert.equal([...body.matchAll(/id="service-\d+"/g)].length, 17, 'All 17 services must reach production');
      assert.equal([...body.matchAll(/\bhidden=""/g)].length, 11, 'Restore Development as the default category');
      assert.ok(!body.includes('service-directory'), 'Remove the unwanted link strip');
      assert.ok(body.includes('Core Matrix'), 'Restore the original Services heading');
    }
    console.log(`200 ${path}`);
  }));
}
for (const path of ['/this-page-does-not-exist-seo-check', '/services/not-a-real-service', '/app.html', '/missing-file.pdf']) {
  const { response, body } = await request(`${origin}${path}`);
  assert.equal(response.status, 404, `${path}: real missing-page status`);
  assert.ok(body.includes('This page isn’t here.'), `${path}: branded error page`);
  assert.ok(body.includes('content="noindex, follow"'), `${path}: not indexable`);
  assert.ok(!body.includes('rel="canonical"'), `${path}: no false homepage canonical`);
  console.log(`404 ${path}`);
}
for (const path of ['/', '/services/smart-contract-audit?source=seo-check']) {
  const { response } = await request(`https://cyphrixtech.com${path}`, { redirect: 'manual' });
  assert.equal(response.status, 308, 'Canonical domain redirect must be permanent');
  assert.equal(response.headers.get('location'), `${origin}${path}`, 'Redirects must preserve the path and query');
}
const { response: apiResponse } = await request(`${origin}/api/send-email`);
assert.equal(apiResponse.status, 405, 'The email API must remain available and reject GET requests');
console.log('Live SEO verification passed: all pages, complete catalogue, heading order, real 404s, permanent redirects and email API.');
