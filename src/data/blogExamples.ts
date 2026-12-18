import type { BlogPost } from '@/data/blog';
import { BLOG_EXAMPLE_COPY } from '@/i18n/blogExamples';

const PHOTO_ROUNDUPS: Partial<Record<string, number>> = {
  'best-photo-organizer-windows-11': 10,
  'best-photo-organizing-software-mac': 7,
};

// Default and folder-rule runs from public/benchmarks/windows-photo-organizers-2026-11-30/zush-names.csv.
const PHOTO_RESULT = { before: '20250828_092505.jpg', after: 'Lifeguard Tower Beach Sunset.jpg' };

const examples = {
  photo: PHOTO_RESULT,
  date: { before: 'DSC01877.ARW', after: '2026-06-14_wedding_first_dance.ARW' },
  invoice: { before: 'scan_0042.pdf', after: '2026-09-12_acme_invoice_1042.pdf' },
  document: { before: 'Document1.docx', after: 'q3-marketing-plan.docx' },
  folder: { before: 'scan_0042.pdf', after: 'Invoices/2026/scan_0042.pdf' },
  screenshot: { before: 'Screenshot 14.02.png', after: 'github-pull-request.png' },
  batch: { before: 'Document1.docx', after: 'q3-marketing-plan-draft.docx' },
  video: { before: 'MOV_0024.mp4', after: 'beach-sunset.mp4' },
};

export type BlogTask = keyof typeof examples;

const bannerExamples = {
  photo: { ...PHOTO_RESULT, image: 'lifeguard-tower' },
  date: { image: 'lisbon-tram', before: 'IMG_4382.jpg', after: '2026-08-30_lisbon_tram_street.jpg' },
  batch: { before: 'scan_001.pdf', after: 'berlin-train-ticket.pdf', image: 'berlin-ticket' },
  document: { before: 'scan_0042.pdf', after: 'acme-service-agreement.pdf', image: 'acme-agreement' },
  folder: { before: 'scan_0042.pdf', after: 'Invoices/2026/acme_1042.pdf', image: 'acme-invoice' },
  screenshot: { before: 'Screenshot 09.41.png', after: 'lisbon-weather.png', image: 'lisbon-weather' },
  invoice: { before: 'invoice.pdf', after: '2026-09-12_acme_1042.pdf', image: 'acme-invoice' },
  video: { before: 'MOV_0812.mp4', after: 'beach-sunset-timelapse.mp4', image: 'beach-sunset' },
};

export function getBannerExample(task: BlogTask, platform: BlogPost['platform'], locale: BlogPost['locale']) {
  const app = { windows: 'File Explorer', mac: 'Finder', general: 'Finder / File Explorer' }[platform];
  const copy = BLOG_EXAMPLE_COPY[locale];
  return {
    ...bannerExamples[task],
    title: copy[task].replace('{app}', app),
    preview: task === 'folder' ? copy.folderPreview : copy.preview,
  };
}

export const comparisons = {
  date: { ...bannerExamples.date, tool: 'PowerRename', result: '2026-08-30_IMG_4382.jpg' },
  batch: { image: 'acme-invoice', ...examples.invoice, tool: 'File Explorer (F2)', result: 'Scan (1).pdf' },
  pattern: { image: 'lisbon-tram', before: 'IMG_4382.jpg', after: 'lisbon-tram-at-night.jpg', tool: 'PowerRename', result: 'Vacation_001.jpg' },
};

// Opt in by source article. New comparisons need an example that matches the reader's task.
const HEADER_TASKS: Partial<Record<string, BlogTask>> = {
  'a-better-finder-rename-alternatives': 'photo',
  'namethispic-alternatives': 'photo',
  'best-screenshot-organizer-apps-mac': 'screenshot',
  'hazel-for-windows-alternatives': 'folder',
  'best-ai-document-organizers': 'folder',
  'best-ai-file-organizers-mac': 'folder',
  'best-ai-file-organizers-windows': 'folder',
  'best-ai-file-sorters': 'folder',
  'file-juggler-alternatives': 'folder',
  'file-organizer-software': 'folder',
  'local-ai-file-organizers-compared': 'folder',
  'sparkle-alternatives': 'folder',
  'zush-vs-ai-file-sorter': 'folder',
  'zush-vs-files-magic-ai': 'folder',
  'zush-vs-sortio': 'folder',
  'paperless-ngx-alternatives': 'document',
  // The German comparison is linked to the English document guide.
  'paperless-ngx-alternative': 'document',
  'renamer-ai-alternatives': 'document',
  'zush-vs-renamed-to': 'document',
  'zush-vs-renamer-ai': 'document',
  'zush-vs-wisfile': 'document',
  'advanced-renamer-alternatives': 'batch',
  'best-ai-file-renamer-tools-2026': 'batch',
  'best-ai-file-renamer-tools-mac-compared': 'batch',
  'best-ai-file-renamer-tools-windows-compared': 'batch',
  'best-file-renamer-tools': 'batch',
  'bulk-rename-utility-alternatives': 'batch',
  'free-ai-file-renamers': 'batch',
  'name-mangler-alternatives': 'batch',
  'renameclick-alternatives': 'batch',
  'zush-vs-airenamer': 'batch',
  'zush-vs-filesdesk': 'batch',
  'zush-vs-namequick': 'batch',
  'zush-vs-renameclick': 'batch',
};

function getTask(slug: string, topic: BlogPost['topic']): BlogTask {
  if (slug === 'rename-photos-by-date-windows') return 'date';
  if (topic === 'screenshots' || slug.includes('screenshot')) return 'screenshot';
  if (topic === 'photos' || /photo|heic|image/.test(slug)) return 'photo';
  if (/invoice|receipt/.test(slug)) return 'invoice';
  if (topic === 'documents' || /document|pdf|scan/.test(slug)) return 'document';
  if (topic === 'videos' || /video|plex/.test(slug)) return 'video';
  if (topic === 'organization' || /organiz|sort|folder|hazel|file-juggler/.test(slug)) return 'folder';
  return 'batch';
}

export function getBlogExample(post: BlogPost) {
  const slug = post.translationOf ?? post.slug;
  const appCount = PHOTO_ROUNDUPS[slug];
  const headerTask = appCount ? 'photo' : HEADER_TASKS[slug] ?? HEADER_TASKS[post.slug];
  const task = headerTask ?? getTask(slug, post.topic);
  const copy = BLOG_EXAMPLE_COPY[post.locale];
  const { title } = getBannerExample(task, post.platform, post.locale);
  return {
    task,
    header: Boolean(headerTask),
    compareLabel: appCount ? copy.compare.replace('{n}', String(appCount)) : undefined,
    sidebar: headerTask === 'photo'
      ? { title: copy.folder, before: PHOTO_RESULT.before, after: 'Nature/Beach Sunset Lifeguard Tower.jpg' }
      : { title, ...examples[task] },
  };
}
