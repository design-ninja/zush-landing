import { DOCUMENT_RENAMER_RESULTS, PDF_RENAMER_RESULTS, SCAN_RENAMER_RESULTS, type BenchmarkTable } from '@/data/benchmarkResults';
import { PDF_TEST_ARCHIVE } from '@/data/datasetArchives';
import type { Locale } from '@/i18n/config';
import de from './renamerTests/de.json';
import fr from './renamerTests/fr.json';
import es from './renamerTests/es.json';
import ptBr from './renamerTests/pt-br.json';
import it from './renamerTests/it.json';
import nl from './renamerTests/nl.json';
import tr from './renamerTests/tr.json';
import ja from './renamerTests/ja.json';
import ko from './renamerTests/ko.json';
import zhCn from './renamerTests/zh-cn.json';

type NonDefaultLocale = Exclude<Locale, 'en'>;

interface TestCopy {
  eyebrow: string;
  title: string;
  intro: string;
  columns: string[];
  note: string;
}

interface RenamerTestsCopy {
  pdf: TestCopy & { scan: string; text: string; guide: string; method: string; csv: string; archive: string };
  /** `types` follows the row order of DOCUMENT_RENAMER_RESULTS. */
  doc: TestCopy & { types: string[]; all: string };
  /** Only for locales with a scan page; `types` follows the row order of SCAN_RENAMER_RESULTS. */
  scan?: TestCopy & {
    types: string[];
    imageAlt: string;
    imageCaption: string;
    all: string;
    quote: string;
    quoteVerdictLabel: string;
    quoteVerdict: string;
    quoteNote: string;
  };
}

const RENAMER_TESTS: Record<NonDefaultLocale, RenamerTestsCopy> = {
  de, fr, es, 'pt-br': ptBr, it, nl, tr, ja, ko, 'zh-cn': zhCn,
};

/** English guide behind the 30-file score; each locale links its own translation. */
export const RENAMER_TEST_GUIDE = 'best-ai-file-renamer-tools-mac-compared';

/** File names and results come from the English tables, so both stay in step. */
export function getLocalizedRenamerTest(
  route: string,
  locale: NonDefaultLocale,
  guideHref = `/blog/${RENAMER_TEST_GUIDE}`,
): BenchmarkTable | undefined {
  const { pdf, doc, scan: scanTest } = RENAMER_TESTS[locale];
  const methodHref = '/benchmarks/pdf-ai-renamers-2026-12-17/README.md';

  if (route === '/rename-pdf-with-ai') {
    const { scan, text, guide, method, csv, archive, ...copy } = pdf;
    return {
      id: PDF_RENAMER_RESULTS.id,
      ...copy,
      rows: PDF_RENAMER_RESULTS.rows.map(([file, type, name]) => [file, type === 'Scan' ? scan : text, name]),
      fileRows: true,
      links: [
        { label: guide, href: guideHref },
        { label: method, href: methodHref },
        { label: csv, href: '/benchmarks/pdf-ai-renamers-2026-12-17/results.csv' },
        { label: archive, href: PDF_TEST_ARCHIVE.doiUrl },
      ],
    };
  }

  if (route === '/rename-documents-with-ai') {
    const { types, all, ...copy } = doc;
    return {
      id: DOCUMENT_RENAMER_RESULTS.id,
      ...copy,
      rows: DOCUMENT_RENAMER_RESULTS.rows.map(([file, , name], index) => [file, types[index], name]),
      fileRows: true,
      links: [
        { label: all, href: `/${locale}/rename-pdf-with-ai#${PDF_RENAMER_RESULTS.id}` },
        { label: pdf.method, href: methodHref },
        { label: pdf.archive, href: PDF_TEST_ARCHIVE.doiUrl },
      ],
    };
  }

  if (route === '/rename-scanned-documents' && scanTest) {
    const { types, imageAlt, imageCaption, all, quote, quoteVerdictLabel, quoteVerdict, quoteNote, ...copy } = scanTest;
    const { id, rows, image, quote: source } = SCAN_RENAMER_RESULTS;
    return {
      id,
      ...copy,
      rows: rows.map(([file, , name], index) => [file, types[index], name]),
      fileRows: true,
      image: image && { ...image, alt: imageAlt, caption: imageCaption },
      links: [
        { label: all, href: `/${locale}/rename-pdf-with-ai#${PDF_RENAMER_RESULTS.id}` },
        { label: pdf.method, href: methodHref },
        { label: pdf.archive, href: PDF_TEST_ARCHIVE.doiUrl },
      ],
      quote: source && {
        ...source,
        text: quote,
        verdict: quoteVerdict,
        verdictLabel: quoteVerdictLabel,
        marks: ['„', '“'],
        note: quoteNote,
      },
    };
  }

  return undefined;
}
