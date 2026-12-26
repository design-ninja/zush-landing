import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const vercelConfig = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const redirects = vercelConfig.redirects ?? [];
const rewrites = vercelConfig.rewrites ?? [];
const headers = vercelConfig.headers ?? [];
const POSTHOG_PROXY_PATH = '/e';

function assertRedirect(source, destination) {
  const redirect = redirects.find((item) => item.source === source);

  assert(redirect, `Missing redirect for ${source}`);
  assert.equal(redirect.destination, destination, `Unexpected destination for ${source}`);
  assert.equal(redirect.permanent, true, `Expected permanent redirect for ${source}`);
}

function assertHostRedirect(source, host, destination) {
  const redirect = redirects.find((item) =>
    item.source === source
    && item.destination === destination
    && item.has?.some((condition) => condition.type === 'host' && condition.value === host),
  );

  assert(redirect, `Missing host redirect for ${host}${source}`);
  assert.equal(redirect.permanent, true, `Expected permanent redirect for ${host}${source}`);
}

function assertHostRedirectPrecedence(firstSource, secondSource, host) {
  const firstIndex = redirects.findIndex((item) =>
    item.source === firstSource
    && item.has?.some((condition) => condition.type === 'host' && condition.value === host),
  );
  const secondIndex = redirects.findIndex((item) =>
    item.source === secondSource
    && item.has?.some((condition) => condition.type === 'host' && condition.value === host),
  );

  assert(firstIndex >= 0, `Missing host redirect for ${host}${firstSource}`);
  assert(secondIndex >= 0, `Missing host redirect for ${host}${secondSource}`);
  assert(firstIndex < secondIndex, `${host}${firstSource} must run before ${host}${secondSource}`);
}

function assertRewrite(source, destination) {
  const rewrite = rewrites.find((item) => item.source === source);

  assert(rewrite, `Missing rewrite for ${source}`);
  assert.equal(rewrite.destination, destination, `Unexpected destination for ${source}`);
}

function assertHeader(source, key, value) {
  const header = headers.find((item) =>
    item.source === source
    && item.headers?.some((entry) => entry.key === key && entry.value === value),
  );

  assert(header, `Missing ${key} header for ${source}`);
}

const trailingSlashRedirectIndex = redirects.findIndex((item) => item.source === '/:path((?!e/).+)/');
assert(trailingSlashRedirectIndex >= 0, 'Missing trailing-slash redirect that excludes the PostHog proxy path.');
assert.equal(
  redirects[trailingSlashRedirectIndex].destination,
  '/:path*',
  'Unexpected trailing-slash redirect destination.',
);

for (const source of ['/rename-images-with-ai/', '/rename-files-with-ai/', '/batch-rename-tool/', '/bulk-rename-files/', '/auto-rename-files/', '/blog/ai-photo-renamer-guide/']) {
  const sourceIndex = redirects.findIndex((item) => item.source === source);

  assert(sourceIndex >= 0, `Missing trailing-slash legacy redirect for ${source}`);
  assert(
    trailingSlashRedirectIndex === -1 || sourceIndex < trailingSlashRedirectIndex,
    `${source} must run before the generic trailing-slash normalizer`,
  );
}

for (const source of [`${POSTHOG_PROXY_PATH}/`, POSTHOG_PROXY_PATH]) {
  const sourceIndex = redirects.findIndex((item) => item.source === source);

  assert(sourceIndex >= 0, `Missing proxy base redirect for ${source}`);
  assert(sourceIndex < trailingSlashRedirectIndex, `${source} must run before the generic trailing-slash normalizer.`);
}

// The Arabic locale was removed; its indexed URLs must land on English pages.
assertRedirect('/ar', '/');
assertRedirect('/ar/:path*', '/:path*');
assertRedirect('/ar/blog/best-ai-file-organizers-windows-ar', '/blog/best-ai-file-organizers-windows');
assertRedirect('/ar/blog/batch-rename-files-mac-guide-ar', '/blog/batch-rename-files-on-mac-complete-guide');
{
  const catchAllIndex = redirects.findIndex((item) => item.source === '/ar/:path*');
  const specificArabicRedirects = redirects.filter((item) => item.source.startsWith('/ar/') && item.source !== '/ar/:path*');
  assert(specificArabicRedirects.length > 0, 'Missing per-article Arabic redirects.');
  for (const item of specificArabicRedirects) {
    assert(redirects.indexOf(item) < catchAllIndex, `${item.source} must run before the /ar catch-all.`);
  }
  assert(
    !redirects.some((item) => /[(|]ar[|)]/.test(item.source)),
    'Locale redirect patterns must not list the removed Arabic locale.',
  );
}

assertRedirect('/rename-images-with-ai/', '/rename-photos-with-ai');
assertRedirect('/rename-images-with-ai', '/rename-photos-with-ai');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/rename-images-with-ai', '/:locale/rename-photos-with-ai');
assertRedirect('/ai-photo-renamer', '/rename-photos-with-ai');
assertRedirect('/blog/ai-ai-file-renamer-tools-mac-compared', '/blog/best-ai-file-renamer-tools-mac-compared');
assertRedirect('/blog/best-ai-file-renamer-tool-mac-compared', '/blog/best-ai-file-renamer-tools-mac-compared');
assertRedirect('/ai-document-renamer', '/rename-documents-with-ai');
assertRedirect('/blog/ai-photo-renamer-guide', '/blog/how-to-rename-images-with-ai-on-macos');
assertRedirect('/blog/ai-photo-renamer-guide/', '/blog/how-to-rename-images-with-ai-on-macos');

assertRedirect('/blog/rename-pdf-files-with-ai-mac', '/rename-pdf-with-ai');
assertRedirect('/blog/rename-pdf-files-with-ai-mac/', '/rename-pdf-with-ai');

assertRedirect('/rename-files-with-ai/', '/');
assertRedirect('/rename-files-with-ai', '/');
assertRedirect('/batch-rename-tool/', '/batch-rename-files');
assertRedirect('/batch-rename-tool', '/batch-rename-files');
assertRedirect('/bulk-rename-files/', '/batch-rename-files');
assertRedirect('/bulk-rename-files', '/batch-rename-files');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/rename-files-with-ai', '/:locale');
assertRedirect('/:locale(fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/batch-rename-files', '/:locale');
assert(
  !redirects.some((item) =>
    item.source === '/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/batch-rename-files'
  ),
  'German batch rename landing page must not be captured by a locale redirect.',
);

assertRedirect('/file-renamer/', '/');
assertRedirect('/file-renamer', '/');
assertRedirect('/ai-file-renamer/', '/');
assertRedirect('/ai-file-renamer', '/');
assertRedirect('/auto-rename-files/', '/');
assertRedirect('/auto-rename-files', '/');
assertRedirect('/byok-setup/', '/docs/byok');
assertRedirect('/byok-setup', '/docs/byok');
assertRedirect('/ollama-setup/', '/docs/offline-ai');
assertRedirect('/ollama-setup', '/docs/offline-ai');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/byok-setup/', '/docs/byok');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/byok-setup', '/docs/byok');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/ollama-setup/', '/docs/offline-ai');
assertRedirect('/:locale(de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)/ollama-setup', '/docs/offline-ai');
assertHostRedirect('/', 'e.zushapp.com', 'https://zushapp.com/');
assertHostRedirect('/:path(.+)/', 'e.zushapp.com', 'https://zushapp.com/e/:path');
assertHostRedirect('/:path*', 'e.zushapp.com', 'https://zushapp.com/e/:path*');
assertHostRedirectPrecedence('/', '/:path*', 'e.zushapp.com');
assertHostRedirectPrecedence('/:path(.+)/', '/:path*', 'e.zushapp.com');
assertRedirect(`${POSTHOG_PROXY_PATH}/`, '/');
assertRedirect(POSTHOG_PROXY_PATH, '/');
assertRedirect('/hi', '/');
assertRedirect('/hi/:path*', '/:path*');

assertRewrite(`${POSTHOG_PROXY_PATH}/static/:path(.*)`, 'https://us-assets.i.posthog.com/static/:path');
assertRewrite(`${POSTHOG_PROXY_PATH}/array/:path(.*)`, 'https://us-assets.i.posthog.com/array/:path');
assertRewrite(`${POSTHOG_PROXY_PATH}/:path(.*)`, 'https://us.i.posthog.com/:path');
assertHeader('/pricing.md', 'X-Robots-Tag', 'noindex, follow');
assertHeader(`${POSTHOG_PROXY_PATH}/:path(.*)`, 'X-Robots-Tag', 'noindex, nofollow');

console.log('[check-seo-redirects] OK: GSC legacy URL redirects validated.');
