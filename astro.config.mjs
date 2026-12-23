import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import { fileURLToPath } from 'node:url';
import remarkGfm from 'remark-gfm';
import { reactHydrationDiagnostics } from './scripts/react-hydration-diagnostics.mjs';
import { posthogSourcemaps } from './scripts/posthog-sourcemaps.mjs';

const SITEMAP_EXCLUDED_PATHS = new Set([
  '/404',
  '/activate',
  '/recover',
  '/thank-you',
  '/manage-subscription',
  '/manage-subscription/confirm',
  '/ai-file-renamer',
  '/batch-rename-tool',
  '/bulk-rename-files',
  '/file-renamer',
  '/byok-setup',
  '/ollama-setup',
  '/blog/search',
]);

const SITEMAP_EXCLUDED_LOCALIZED_ROUTE = /^\/(?:de|fr|es|pt-br|nl|it|ja|ko|zh-cn|tr)\/(?:404|activate|recover|thank-you|manage-subscription(?:\/confirm)?)$/;

const shouldIncludeInGeneratedSitemap = (page) => {
  const { pathname } = new URL(page);
  if (SITEMAP_EXCLUDED_PATHS.has(pathname)) return false;
  if (SITEMAP_EXCLUDED_LOCALIZED_ROUTE.test(pathname)) return false;
  if (pathname.endsWith('.xml') || pathname.endsWith('.txt')) return false;
  return true;
};

export default defineConfig({
  site: 'https://zushapp.com',
  output: 'static',
  // Vercel handles slash canonicalization so the PostHog proxy path can be excluded.
  trailingSlash: 'never',
  redirects: {
    '/sitemap-index.xml': { status: 301, destination: '/sitemap.xml' },
    '/sitemap-0.xml': { status: 301, destination: '/sitemap.xml' },
    '/download/windows': { status: 301, destination: '/windows' },
    '/byok-setup': { status: 301, destination: '/docs/byok' },
    '/ollama-setup': { status: 301, destination: '/docs/offline-ai' },
    '/blog/medical-records-file-naming-convention': { status: 301, destination: '/for-medical' },
    '/blog/ai-photo-renamer-guide': { status: 301, destination: '/blog/how-to-rename-images-with-ai-on-macos' },
    '/docs/windows-batch-rename-files': { status: 301, destination: '/docs/batch-rename-files' },
    '/docs/windows-folder-monitoring': { status: 301, destination: '/docs/folder-monitoring' },
    '/docs/search-files-by-content-windows': { status: 301, destination: '/docs/file-search' },
    '/docs/windows-offline-ai': { status: 301, destination: '/docs/offline-ai' },
    '/docs/windows-undo-rename-history': { status: 301, destination: '/docs/undo-history' },
  },
  integrations: [
    sitemap({
      filter: shouldIncludeInGeneratedSitemap,
    }),
    starlight({
      title: 'Zush Docs',
      description: 'Documentation for Zush AI file renaming on Mac and Windows.',
      routeMiddleware: './src/starlightRoute.ts',
      components: { PageFrame: './src/components/Snowfall/DocsPageFrame.astro' },
      // Starlight emits og:title/description but no image, so shared docs links
      // render without a preview. Reuse the site-wide social card.
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://zushapp.com/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Zush AI File Renamer for Mac and Windows' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://zushapp.com/og-image.png' } },
      ],
      favicon: '/favicon/favicon.ico',
      logo: {
        src: './src/assets/zush-docs-logo.webp',
        alt: 'Zush',
      },
      customCss: ['./src/styles/starlight-tokens.scss', './src/styles/starlight.css'],
      lastUpdated: true,
      pagefind: true,
      credits: false,
      disable404Route: true,
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'Overview', link: '/docs' },
            { label: 'Get started', link: '/docs/get-started' },
            { label: 'Install and update', link: '/docs/install-update' },
            { label: 'Pricing and limits', link: '/docs/pricing-limits' },
          ],
        },
        {
          label: 'Rename and organize',
          items: [
            { label: 'Batch rename files', link: '/docs/batch-rename-files' },
            { label: 'Folder monitoring', link: '/docs/folder-monitoring' },
            { label: 'Folder sorting', link: '/docs/folder-sorting' },
            { label: 'Duplicate files', link: '/docs/duplicates' },
            { label: 'Quick Rename', link: '/docs/quick-rename' },
            { label: 'MCP setup', link: '/docs/mcp' },
            { label: 'Undo history', link: '/docs/undo-history' },
            { label: 'Find files later', link: '/docs/file-search' },
          ],
        },
        {
          label: 'Set up filenames',
          items: [
            { label: 'Templates', link: '/docs/templates' },
            { label: 'Naming Blocks', link: '/docs/naming-blocks' },
            { label: 'Custom AI Blocks', link: '/docs/custom-ai-blocks' },
            { label: 'Custom prompts', link: '/docs/custom-prompts' },
            { label: 'Metadata and tags', link: '/docs/metadata-tags' },
            { label: 'Import & export Templates', link: '/docs/template-import-export' },
          ],
        },
        {
          label: 'Choose your AI',
          items: [
            { label: 'AI modes', link: '/docs/ai-modes' },
            { label: 'Zush Cloud AI', link: '/docs/zush-cloud-ai' },
            { label: 'Your own API key (BYOK)', link: '/docs/byok' },
            { label: 'Local AI overview', link: '/docs/local-ai' },
            { label: 'Ollama setup', link: '/docs/offline-ai' },
            { label: 'LM Studio setup', link: '/docs/lm-studio' },
            { label: 'Privacy and security', link: '/docs/privacy-security' },
          ],
        },
        {
          label: 'Workflow examples',
          collapsed: true,
          items: [
            { label: 'Invoices', link: '/docs/templates/invoices' },
            { label: 'Receipts & expenses', link: '/docs/templates/receipts-expenses' },
            { label: 'Medical records', link: '/docs/templates/medical-records' },
            { label: 'Legal documents', link: '/docs/templates/legal-documents' },
            { label: 'Movies & TV', link: '/docs/templates/movies-tv' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'Supported file types', link: '/docs/supported-file-types' },
            { label: 'Audio and video analysis', link: '/docs/audio-video' },
          ],
        },
        {
          label: 'Product pages',
          items: [
            { label: 'Zush for Windows', link: '/windows' },
            { label: 'Zush for Mac', link: '/mac' },
            { label: 'Pricing', link: '/#pricing' },
          ],
        },
      ],
    }),
    mdx(),
    react(),
  ],
  adapter: vercel({
    // Analytics is injected explicitly in BaseLayout.
    // Keep adapter-level Vercel Web Analytics off so it is not added accidentally.
    webAnalytics: {
      enabled: false,
    },
  }),
  markdown: {
    processor: unified({
      remarkPlugins: [remarkGfm],
      gfm: true,
      smartypants: true,
    }),
  },
  vite: {
    plugins: [reactHydrationDiagnostics(), posthogSourcemaps()],
    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**', '**/.secrets/**'],
      },
      watch: {
        // Production builds write hundreds of files here. Watching them can
        // flood a long-running dev server and delay React island hydration.
        ignored: ['**/dist/**', '**/.vercel/**', '**/.secrets/**'],
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          loadPaths: [
            fileURLToPath(new URL('./', import.meta.url)),
            fileURLToPath(new URL('./src', import.meta.url)),
          ],
        },
      },
    },
  },
});
