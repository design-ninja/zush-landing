import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  BLOG_PUBLIC_TAGS,
  getBlogPublicTagSlug,
  type BlogPublicTagSlug,
} from '@/data/blogTaxonomy';
import {
  BLOG_PLATFORM_META,
  type BlogLocale,
  type BlogPlatform,
  type BlogTopic,
} from '@/data/blogSchema';
import { LOCALE_META, type Locale } from '@/i18n/config';
import { getGitDate } from '@/utils/gitDate';

const DEFAULT_BLOG_LOCALE: BlogLocale = 'en';

export type BlogEntry = CollectionEntry<'blog'>;

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  dateValue: Date;
  tags: string[];
  tldr: string;
  platform: BlogPlatform;
  topic: BlogTopic;
  wordCount: number;
  readingTime: number;
  authorName: string;
  reviewerName: string;
  reviewedAt: string;
  reviewedDateValue: Date;
  /**
   * When the post last changed, as an ISO date-time: the later of the last commit
   * to its source file and its `reviewed` date. Feeds dateModified,
   * article:modified_time and the sitemap lastmod. Read lazily, since it asks git.
   */
  readonly modifiedAt: string;
  noindex: boolean;
  canonical?: string;
  featuredOrder?: number;
  locale: BlogLocale;
  /** For a translated post: the English slug it translates. */
  translationOf?: string;
  /** Source file of the entry as reported by the content loader. */
  sourcePath?: string;
}

export interface BlogPostDetails {
  entry: BlogEntry;
  post: BlogPost;
  faq: FAQItem[];
}

/**
 * One post as the client-side blog search sees it. `body` is the full article as
 * plain text, so the search covers what a post actually says, not just its title
 * and frontmatter.
 */
export interface BlogSearchDoc {
  slug: string;
  title: string;
  description: string;
  tldr: string;
  tags: string[];
  platform: BlogPlatform;
  topic: BlogTopic;
  date: string;
  readingTime: number;
  body: string;
}

export interface BlogSection {
  platform: BlogPlatform;
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
  posts: BlogPost[];
}

export interface BlogTag {
  id: BlogPublicTagSlug;
  slug: string;
  label: string;
  count: number;
  description: string;
  seoTitle: string;
  seoDescription: string;
  indexable: boolean;
  posts: BlogPost[];
}

const INDEXABLE_TAG_MIN_POSTS = 7;
const TAG_PAGES_INDEXABLE = true;
const WORDS_PER_MINUTE = 200;

function toIsoDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

function sanitizeBody(body: string): string {
  return body
    .replace(/^import\s.+$/gm, '')
    .replace(/^export\s.+$/gm, '')
    .trim();
}

/**
 * Turn MDX into searchable prose: drop code blocks, JSX tags, and markdown
 * punctuation, but keep the text inside inline components such as
 * `<BlogHighlight>` — that is where a lot of the comparison copy lives.
 */
function toSearchText(body: string): string {
  return body
    .replace(/^import\s.+$/gm, '')
    .replace(/^export\s.+$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
    .replace(/\{[^{}]*\}/g, ' ')
    .replace(/^\s{0,3}[-*+]\s+/gm, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, ' ')
    .replace(/^\s{0,3}>\s?/gm, ' ')
    // Emphasis and code markers sit tight against the words they wrap, so they
    // are dropped rather than replaced with a space.
    .replace(/[*`~]+/g, '')
    .replace(/\|/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(content: string, locale: BlogLocale = DEFAULT_BLOG_LOCALE): number {
  // `\w` is ASCII-only in JavaScript, so the previous counter treated complete
  // CJK and other non-Latin articles as thin content. Intl.Segmenter
  // provides locale-aware word boundaries and keeps sitemap eligibility and
  // reading-time metadata consistent across every supported language.
  const Segmenter = (Intl as unknown as {
    Segmenter: new (
      locale: string,
      options: { granularity: 'word' },
    ) => { segment: (input: string) => Iterable<{ isWordLike?: boolean }> };
  }).Segmenter;
  const segmenter = new Segmenter(locale, { granularity: 'word' });
  return [...segmenter.segment(content)].filter((segment) => segment.isWordLike).length;
}

function isFAQHeading(line: string): boolean {
  return /^##\s+(?:faq|sss|frequently asked questions|häufig(?:e| gestellte) fragen|questions fréquentes|foire aux questions|preguntas frecuentes|perguntas frequentes|domande frequenti|veelgestelde vragen|sık(?:ça)? sorulan sorular|よくある質問|자주 묻는 질문|常见问题|常问问题)(?:\s*\(FAQ\))?\s*$/i.test(line.trim());
}

function isTopLevelHeading(line: string): boolean {
  return /^##\s+\S/.test(line.trim());
}

function extractFAQ(content: string): FAQItem[] {
  const lines = content.split('\n');
  const faqStartIndex = lines.findIndex((line, index) => {
    if (!isFAQHeading(line)) return false;
    // A localized "Common problems" heading can have the same wording as FAQ.
    // Only select a section that actually contains question subheadings.
    for (const next of lines.slice(index + 1)) {
      if (isTopLevelHeading(next)) return false;
      if (/^###\s+/.test(next)) return true;
    }
    return false;
  });

  if (faqStartIndex < 0) return [];

  const items: FAQItem[] = [];
  let currentQuestion = '';
  let currentAnswer = '';

  for (const line of lines.slice(faqStartIndex + 1)) {
    if (isTopLevelHeading(line)) {
      break;
    }

    const questionMatch = line.match(/^###\s+(.+)/);
    if (questionMatch) {
      if (currentQuestion && currentAnswer.trim()) {
        items.push({
          question: currentQuestion,
          answer: currentAnswer.trim(),
        });
      }
      currentQuestion = questionMatch[1];
      currentAnswer = '';
      continue;
    }

    if (currentQuestion) {
      currentAnswer += `${line}\n`;
    }
  }

  if (currentQuestion && currentAnswer.trim()) {
    items.push({
      question: currentQuestion,
      answer: currentAnswer.trim(),
    });
  }

  return items;
}

function sortEntriesByDate(entries: BlogEntry[]): BlogEntry[] {
  return [...entries].sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function normalizeTagSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatBlogDate(value: string | Date, dateLocale = 'en-US'): string {
  const date = typeof value === 'string' ? new Date(`${value}T00:00:00`) : value;

  try {
    return date.toLocaleDateString(dateLocale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return typeof value === 'string' ? value : toIsoDate(value);
  }
}

// Every prerendered page lists blog posts (header, footer, related posts), and
// getCollection returns fresh entry objects on each call, so without this the
// build re-segmented every post body about 370,000 times. The key includes the
// content digest, so an edited post in dev is never served stale.
const blogPostByContent = new Map<string, BlogPost>();

function toBlogPost(entry: BlogEntry): BlogPost {
  const key = `${entry.id}\u0000${entry.digest ?? entry.body ?? ''}`;
  let post = blogPostByContent.get(key);
  if (!post) {
    post = buildBlogPost(entry);
    blogPostByContent.set(key, post);
  }
  return post;
}

function getBlogSourceFile(entry: BlogEntry): string {
  // The loader id comes from the frontmatter slug, so translations living in
  // blog/<locale>/ cannot be rebuilt from it; prefer the loader's own file path.
  if (entry.filePath) {
    return entry.filePath.startsWith('/') ? entry.filePath : join(process.cwd(), entry.filePath);
  }
  return join(process.cwd(), 'src', 'content', 'blog', `${entry.id}.mdx`);
}

function resolveModifiedAt(entry: BlogEntry, reviewedDateValue: Date): string {
  // No filesystem-mtime fallback: on a shallow clone mtime is the checkout time.
  // Without git history the post falls back to its own frontmatter dates.
  const gitDate = getGitDate(getBlogSourceFile(entry));
  const sourceDate = gitDate ? new Date(gitDate) : entry.data.date;
  const latest = [sourceDate, reviewedDateValue, entry.data.date]
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  return latest.toISOString().replace('.000Z', 'Z');
}

function buildBlogPost(entry: BlogEntry): BlogPost {
  const sanitizedBody = sanitizeBody(entry.body);
  const wordCount = countWords(sanitizedBody, entry.data.locale);
  const reviewedDateValue = entry.data.reviewed ?? entry.data.date;
  let modifiedAt: string | undefined;

  return {
    id: entry.id,
    sourcePath: entry.filePath,
    slug: entry.data.slug,
    title: entry.data.title,
    description: entry.data.description,
    date: toIsoDate(entry.data.date),
    dateValue: entry.data.date,
    tags: entry.data.tags,
    tldr: entry.data.tldr,
    platform: entry.data.platform,
    topic: entry.data.topic,
    wordCount,
    readingTime: Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE)),
    authorName: entry.data.author ?? 'lirik',
    reviewerName: entry.data.reviewer ?? '',
    reviewedAt: toIsoDate(reviewedDateValue),
    reviewedDateValue,
    get modifiedAt() {
      return (modifiedAt ??= resolveModifiedAt(entry, reviewedDateValue));
    },
    noindex: entry.data.noindex === true,
    canonical: entry.data.canonical || undefined,
    featuredOrder: entry.data.featuredOrder,
    locale: entry.data.locale,
    translationOf: entry.data.translationOf || undefined,
  };
}

/**
 * Fail the build rather than ship a half-wired translation: every non-English
 * post must declare the English slug it translates, that slug must exist, and no
 * two posts may claim the same (locale, translationOf) pair. A silent break here
 * would produce one-sided hreflang, which Google ignores entirely.
 */
function assertTranslationIntegrity(entries: BlogEntry[]): void {
  const englishSlugs = new Set(
    entries
      .filter((entry) => entry.data.locale === DEFAULT_BLOG_LOCALE)
      .map((entry) => entry.data.slug),
  );
  const seen = new Set<string>();

  for (const entry of entries) {
    if (entry.data.locale === DEFAULT_BLOG_LOCALE) {
      continue;
    }

    const { locale, slug, translationOf } = entry.data;

    if (!translationOf) {
      throw new Error(
        `Blog post "${slug}" has locale "${locale}" but no translationOf. Every non-${DEFAULT_BLOG_LOCALE} post must name the English slug it translates.`,
      );
    }

    if (!englishSlugs.has(translationOf)) {
      throw new Error(
        `Blog post "${slug}" declares translationOf "${translationOf}", which is not an existing English blog slug.`,
      );
    }

    const pair = `${locale}::${translationOf}`;
    if (seen.has(pair)) {
      throw new Error(
        `Duplicate translation: two "${locale}" posts both translate "${translationOf}". Each English post may have at most one translation per locale.`,
      );
    }
    seen.add(pair);
  }
}

async function getAllEntries(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog');
  assertTranslationIntegrity(entries);
  return entries;
}

async function getEntriesForLocale(locale: BlogLocale): Promise<BlogEntry[]> {
  return sortEntriesByDate(
    (await getAllEntries()).filter((entry: BlogEntry) => entry.data.locale === locale),
  );
}

/**
 * English posts only. Every English listing surface (index, archive, tags,
 * related, search index, sitemap tag pages) goes through this, so translations
 * cannot leak into them.
 */
async function getSortedEntries(): Promise<BlogEntry[]> {
  return getEntriesForLocale(DEFAULT_BLOG_LOCALE);
}

export async function getAllPosts(): Promise<BlogPost[]> {
  return (await getSortedEntries()).map(toBlogPost);
}

/** Posts authored in one locale. For `en` this is identical to getAllPosts(). */
async function getLocalizedPosts(locale: BlogLocale): Promise<BlogPost[]> {
  return (await getEntriesForLocale(locale)).map(toBlogPost);
}

/** Every non-English post, across all translated locales. */
export async function getTranslatedPosts(): Promise<BlogPost[]> {
  return sortEntriesByDate(
    (await getAllEntries()).filter(
      (entry: BlogEntry) => entry.data.locale !== DEFAULT_BLOG_LOCALE,
    ),
  ).map(toBlogPost);
}

/** Translated posts of one locale, newest first. Feeds `/<locale>/blog`. */
export async function getTranslatedPostsForLocale(locale: BlogLocale): Promise<BlogPost[]> {
  if (locale === DEFAULT_BLOG_LOCALE) return [];
  return getLocalizedPosts(locale);
}

/** Locales that have at least one translated post, so `/<locale>/blog` exists. */
export async function getTranslatedBlogLocales(): Promise<BlogLocale[]> {
  const locales = new Set<BlogLocale>();
  for (const post of await getTranslatedPosts()) locales.add(post.locale);
  return [...locales];
}

/** Blog list for a page's locale: `/<locale>/blog` when that locale has translations, else `/blog`. */
export async function getBlogIndexPath(locale: BlogLocale): Promise<string> {
  if (locale === DEFAULT_BLOG_LOCALE) return '/blog';
  const locales = await getTranslatedBlogLocales();
  return locales.includes(locale) ? `/${LOCALE_META[locale as Locale].slug}/blog` : '/blog';
}

/** Translations of one English post, keyed by their locale. */
export async function getTranslationsBySlug(
  englishSlug: string,
): Promise<Partial<Record<BlogLocale, BlogPost>>> {
  const translations: Partial<Record<BlogLocale, BlogPost>> = {};

  for (const post of await getTranslatedPosts()) {
    if (post.translationOf === englishSlug) {
      translations[post.locale] = post;
    }
  }

  return translations;
}

export async function getBlogPostBySlug(
  slug: string,
  locale: BlogLocale = DEFAULT_BLOG_LOCALE,
): Promise<BlogPostDetails | undefined> {
  const entry = (await getAllEntries()).find(
    (item: BlogEntry) => item.data.slug === slug && item.data.locale === locale,
  );

  if (!entry) {
    return undefined;
  }

  const sanitizedBody = sanitizeBody(entry.body);

  return {
    entry,
    post: toBlogPost(entry),
    faq: extractFAQ(sanitizedBody),
  };
}

export async function getFeaturedPostsByPlatform(
  platform: BlogPlatform,
  limit?: number,
): Promise<BlogPost[]> {
  const posts = (await getAllPosts())
    .filter((post) => post.platform === platform)
    .sort((a, b) => {
      if (a.featuredOrder != null && b.featuredOrder != null) {
        return a.featuredOrder - b.featuredOrder;
      }

      if (a.featuredOrder != null) return -1;
      if (b.featuredOrder != null) return 1;

      return b.dateValue.getTime() - a.dateValue.getTime();
    });

  if (typeof limit === 'number') {
    return posts.slice(0, limit);
  }

  return posts;
}

export async function getBlogIndexSections(): Promise<BlogSection[]> {
  const platforms: BlogPlatform[] = ['general', 'mac', 'windows'];

  return Promise.all(
    platforms.map(async (platform) => ({
      platform,
      ...BLOG_PLATFORM_META[platform],
      posts: await getFeaturedPostsByPlatform(platform, 3),
    })),
  );
}

function scoreRelatedPost(current: BlogPost, candidate: BlogPost): number {
  const currentTags = new Set(current.tags);
  const tagOverlap = candidate.tags.filter((tag) => currentTags.has(tag)).length;
  const sameTopic = candidate.topic === current.topic;
  const samePlatform = candidate.platform === current.platform;
  const crossPlatformBridge =
    current.platform !== 'general' && candidate.platform === 'general';
  const platformExpansion =
    current.platform === 'general' &&
    candidate.platform !== 'general' &&
    candidate.topic === current.topic;

  return (
    (sameTopic ? 100 : 0) +
    tagOverlap * 12 +
    (samePlatform ? 25 : 0) +
    (crossPlatformBridge ? 12 : 0) +
    (platformExpansion ? 8 : 0) +
    candidate.dateValue.getTime() / 10 ** 15
  );
}

function pickTopCandidate(
  posts: BlogPost[],
  currentSlug: string,
  selected: Set<string>,
  predicate: (post: BlogPost) => boolean,
): BlogPost | undefined {
  return posts.find(
    (post) =>
      post.slug !== currentSlug &&
      !selected.has(post.slug) &&
      predicate(post),
  );
}

export async function getRelatedPosts(slug: string, limit = 3): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  const current = posts.find((post) => post.slug === slug);

  if (!current) {
    return [];
  }

  const ranked = posts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => scoreRelatedPost(current, b) - scoreRelatedPost(current, a));

  const selected: BlogPost[] = [];
  const selectedSlugs = new Set<string>();

  const add = (post?: BlogPost) => {
    if (!post || selectedSlugs.has(post.slug)) {
      return;
    }

    selected.push(post);
    selectedSlugs.add(post.slug);
  };

  if (current.platform === 'general') {
    add(pickTopCandidate(ranked, slug, selectedSlugs, (post) => post.platform === 'general'));
    add(pickTopCandidate(ranked, slug, selectedSlugs, (post) => post.platform === 'mac'));
    add(pickTopCandidate(ranked, slug, selectedSlugs, (post) => post.platform === 'windows'));
  } else {
    add(
      pickTopCandidate(
        ranked,
        slug,
        selectedSlugs,
        (post) => post.platform === current.platform,
      ),
    );
    add(pickTopCandidate(ranked, slug, selectedSlugs, (post) => post.platform === 'general'));
    add(
      pickTopCandidate(
        ranked,
        slug,
        selectedSlugs,
        (post) => post.platform === current.platform,
      ),
    );
  }

  for (const post of ranked) {
    if (selected.length >= limit) {
      break;
    }
    add(post);
  }

  return selected.slice(0, limit);
}

/**
 * Related posts for a translated post, staying inside its own language: take the
 * ranking computed for the English source, then keep only those English posts
 * that have a translation in the same locale. Never links a German reader out to
 * an English article from the "related" block.
 */
export async function getTranslatedRelatedPosts(
  post: BlogPost,
  limit = 3,
): Promise<BlogPost[]> {
  if (post.locale === DEFAULT_BLOG_LOCALE || !post.translationOf) {
    return [];
  }

  const siblings = await getLocalizedPosts(post.locale);
  const bySourceSlug = new Map(
    siblings
      .filter((sibling) => sibling.translationOf)
      .map((sibling) => [sibling.translationOf as string, sibling]),
  );

  const englishRanking = await getRelatedPosts(
    post.translationOf,
    Math.max(limit * 4, 12),
  );

  const selected: BlogPost[] = [];

  for (const englishPost of englishRanking) {
    const translated = bySourceSlug.get(englishPost.slug);

    if (translated && translated.slug !== post.slug) {
      selected.push(translated);
    }

    if (selected.length >= limit) {
      break;
    }
  }

  return selected;
}

export async function getBlogSearchIndex(): Promise<BlogSearchDoc[]> {
  const entries = await getSortedEntries();

  return entries.map((entry) => {
    const post = toBlogPost(entry);

    return {
      slug: post.slug,
      title: post.title,
      description: post.description,
      tldr: post.tldr,
      tags: post.tags,
      platform: post.platform,
      topic: post.topic,
      date: post.date,
      readingTime: post.readingTime,
      body: toSearchText(entry.body),
    };
  });
}

export async function getRecentBlogPosts(limit = 6): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.slice(0, limit);
}

export async function getAllTags(): Promise<BlogTag[]> {
  const posts = await getAllPosts();
  const tags = new Map<BlogPublicTagSlug, BlogTag>();

  for (const post of posts) {
    for (const label of post.tags) {
      const slug = getBlogPublicTagSlug(label);
      if (!slug) {
        continue;
      }
      const current = tags.get(slug);

      if (current) {
        current.count += 1;
        current.posts.push(post);
        continue;
      }

      const meta = BLOG_PUBLIC_TAGS[slug];
      tags.set(slug, {
        id: slug,
        slug,
        label,
        count: 1,
        description: meta.description,
        seoTitle: meta.seoTitle,
        seoDescription: meta.seoDescription,
        indexable: true,
        posts: [post],
      });
    }
  }

  return [...tags.values()]
    .map((tag) => ({
      ...tag,
      indexable: TAG_PAGES_INDEXABLE && tag.count >= INDEXABLE_TAG_MIN_POSTS,
      posts: tag.posts.sort(
        (a, b) => b.dateValue.getTime() - a.dateValue.getTime(),
      ),
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function isSitemapEligibleBlogPost(post: BlogPost, thinContentThreshold: number): boolean {
  return (
    post.wordCount >= thinContentThreshold &&
    !post.noindex &&
    !post.canonical
  );
}
