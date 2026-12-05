import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const SITE_URL = 'https://onlinebandung.com';
const CONTENT_PATHS = [
  ['src/content/blog/', 'blog'],
  ['src/content/jasa/', 'jasa'],
  ['src/content/products/', 'product'],
  ['src/content/pages/', ''],
];

export const contentPathToUrl = (filePath) => {
  const normalizedPath = filePath.replaceAll('\\', '/');
  const match = CONTENT_PATHS.find(([prefix]) => normalizedPath.startsWith(prefix));
  const extension = normalizedPath.endsWith('.mdoc') ? '.mdoc' : '.md';
  if (
    !match ||
    (extension === '.mdoc' && !normalizedPath.startsWith('src/content/pages/')) ||
    !normalizedPath.endsWith(extension)
  ) {
    return null;
  }

  const [prefix, routePrefix] = match;
  const slug = normalizedPath.slice(prefix.length, -extension.length);
  if (!slug || slug.split('/').some((part) => !part || part === '.' || part === '..')) return null;

  const path = [routePrefix, ...slug.split('/')].filter(Boolean).map(encodeURIComponent).join('/');
  return new URL(`/${path}/`, SITE_URL).href;
};

export const getChangedContentUrls = (before, current) => {
  if (!before) {
    throw new Error('Push event is missing its previous commit SHA; cannot determine changed URLs.');
  }
  if (!current) {
    throw new Error('Push event is missing its current commit SHA; cannot determine changed URLs.');
  }

  const initialPush = /^0+$/.test(before);
  const gitArgs = initialPush
    ? ['ls-files', '-z', '--', ...CONTENT_PATHS.map(([prefix]) => prefix.slice(0, -1))]
    : ['diff', '--name-only', '-z', '--diff-filter=ACMRT', before, current, '--'];
  const changedPaths = execFileSync('git', gitArgs, { encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);

  return [...new Set(changedPaths.map(contentPathToUrl).filter(Boolean))];
};

export const submitIndexNow = async (urls, key) => {
  for (let offset = 0; offset < urls.length; offset += 10000) {
    const batch = urls.slice(offset, offset + 10000);
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key,
        keyLocation: `${SITE_URL}/${key}.txt`,
        urlList: batch,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(`IndexNow returned HTTP ${response.status}: ${details || 'no response body'}`);
    }

    console.log(`IndexNow accepted ${batch.length} URL(s) (HTTP ${response.status}).`);
  }
};

const run = async () => {
  if (process.env.GITHUB_EVENT_NAME !== 'push') {
    console.log('Skipping IndexNow: this workflow run was not triggered by a push.');
    return;
  }

  const config = JSON.parse(await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));
  const key = config.vars?.INDEXNOW_KEY;
  if (typeof key !== 'string' || !/^[a-f0-9]{8}-?[a-f0-9]{4}-?[a-f0-9]{4}-?[a-f0-9]{4}-?[a-f0-9]{12}$/i.test(key) &&
      !/^[a-z0-9]{8,128}$/i.test(key)) {
    throw new Error('wrangler.jsonc must define a valid IndexNow key in vars.INDEXNOW_KEY.');
  }

  const urls = getChangedContentUrls(process.env.GITHUB_EVENT_BEFORE, process.env.GITHUB_SHA);
  if (urls.length === 0) {
    console.log('No supported content URLs changed; skipping IndexNow.');
    return;
  }

  console.log(`Submitting ${urls.length} changed content URL(s) to IndexNow.`);
  await submitIndexNow(urls, key);
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run().catch((error) => {
    console.error('[IndexNow] notification failed:', error);
    process.exitCode = 1;
  });
}
