import assert from 'node:assert/strict';
import test from 'node:test';
import { contentPathToUrl, getChangedContentUrls } from './submit-indexnow.mjs';

test('maps supported markdown content to public URLs', () => {
  assert.equal(
    contentPathToUrl('src/content/blog/guide.md'),
    'https://onlinebandung.com/blog/guide/',
  );
  assert.equal(
    contentPathToUrl('src\\content\\pages\\landing-page.mdoc'),
    'https://onlinebandung.com/landing-page/',
  );
});

test('ignores unsupported extensions and mdoc outside landing pages', () => {
  assert.equal(contentPathToUrl('src/content/pages/landing-page.md'), 'https://onlinebandung.com/landing-page/');
  assert.equal(contentPathToUrl('src/content/jasa/service.mdoc'), null);
  assert.equal(contentPathToUrl('src/content/pages/landing-page.txt'), null);
});

test('includes all tracked content when the push has no previous commit', () => {
  const urls = getChangedContentUrls('0000000000000000000000000000000000000000', 'HEAD');

  assert.ok(urls.includes('https://onlinebandung.com/pesan-air-bersih-tangki-bandung/'));
  assert.ok(urls.includes('https://onlinebandung.com/blog/baju-seragam-perawat/'));
});
