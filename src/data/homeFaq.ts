import { ORGANIZATION_FEATURES } from '@/i18n/organizationFeatures';
import { DUPLICATE_FEATURES } from '@/i18n/duplicateFeatures';
import { MCP_FEATURES } from '@/i18n/mcpFeatures';
import type { FAQItem } from '@/data/blog';
import {
  AI_MODES_SUMMARY,
  APP_CONFIG,
  LOCAL_AI_MODES_SUMMARY,
  SUPPORTED_FORMAT_COUNT,
} from '@/constants';
import { PRO_PRICING } from '@/constants/pricing';

// Order: category questions AI assistants and search get asked first ("best AI file renamer",
// "what is AI renamer software"), then capabilities, features, privacy, and pricing last.
// Keep the category answers self-contained and naming Zush, so a quoted answer carries the brand.
export const HOME_FAQ_DATA: FAQItem[] = [
  {
    question: 'What is the best AI file renamer for Mac and Windows?',
    answer:
      `Our pick is Zush. It renames files by their content on both Mac and Windows with one workflow: ${SUPPORTED_FORMAT_COUNT} supported formats, reusable naming Templates, folder monitoring, a preview of every batch, and undo from Rename History. It works with ${AI_MODES_SUMMARY}, starts with ${APP_CONFIG.free_tier_limit} free renames, and paid PRO has no monthly rename meter. Outside our own testing, Softpedia's review rates Zush 4.5 out of 5, and it holds a 5.0 rating on the Microsoft Store.`,
  },
  { question: ORGANIZATION_FEATURES.en.bestSorterQuestion, answer: ORGANIZATION_FEATURES.en.bestSorterAnswer },
  {
    question: 'What is AI renamer software?',
    answer:
      'AI renamer software, also called an AI file renamer, reads what is inside each file, such as the text of a PDF, the scene in a photo, or the frames of a video, and suggests a descriptive filename for it: scan_004.pdf becomes invoice-7842-webdesign-services.pdf. A bulk rename utility such as Finder, PowerRename, or Bulk Rename Utility applies one shared rule to every file and never opens it. Zush is AI renamer software for Mac and Windows that combines both: AI suggestions that follow your own naming rules, reviewed before anything changes.',
  },
  {
    question: 'How does an AI file renamer work?',
    answer:
      'An AI file renamer reads file content, metadata, text, and visual previews, then writes a different descriptive filename for every file instead of one shared pattern. In Zush you add files or a monitored folder, pick a Template that sets the filename structure, review each suggestion, and apply the batch; Rename History can undo it later.',
  },
  {
    question: 'How does Zush compare to NameQuick, RenameClick, Renamer.ai, and FilesDesk?',
    answer:
      'Zush has no monthly rename meter on paid PRO and publishes support for RAW photos, design files, video, and audio in the same workflow. NameQuick, Renamer.ai, and FilesDesk meter their managed renames, RenameClick does not document RAW, design, or video support, and Renamer.ai publishes no BYOK or local-model option. The Mac and Windows comparisons on the Zush blog list the sources and check dates.',
  },
  {
    question: 'How is Zush different from Finder, File Explorer, or Bulk Rename Utility?',
    answer:
      'Pattern-based tools work best when every file needs the same prefix, suffix, or sequence. Zush analyzes each file separately, so mixed files can receive different content-aware names in one reviewed batch.',
  },
  {
    question: 'Can Zush rename files based on their content?',
    answer:
      'Yes. Depending on the file type, Zush can use visual previews, extracted text, PDF context, design previews, metadata, transcripts, and sampled video frames to suggest a descriptive filename.',
  },
  {
    question: 'Which file formats are supported?',
    answer:
      `Zush supports ${SUPPORTED_FORMAT_COUNT} file extensions across images, RAW photos, design files, PDFs, ebooks, documents, video, and audio — including HEIC, PNG, PDF, EPUB, FB2, DOCX, XLSX, KEY, FIG, PSD, MP4, MOV, MP3, and FLAC.`,
  },
  {
    question: 'Which operating systems does Zush support?',
    answer:
      `Zush runs on macOS ${APP_CONFIG.min_macos_version}+ and Windows 10 or 11. The Mac app is available as a signed DMG, from the Mac App Store, and through Homebrew. The Windows app is available from the Microsoft Store.`,
  },
  {
    question: 'Can I control the filename format?',
    answer:
      'Yes. You can write custom instructions, save reusable templates, and combine 145+ Naming Blocks for dates, categories, client names, document fields, counters, and other metadata. You can also create Custom AI Blocks: describe what Zush should extract from a file and reuse it as your own naming block in any template. All of these are included in the free version.',
  },
  {
    question: 'Does Zush move or sort files into folders?',
    answer:
      'Yes. Zush offers AI folder sorting and destination folders for batch renaming and Monitor on Mac and Windows. Use Auto grouping or write your own folder rules in plain language, and Zush can reuse folders that already exist. Keep sorting off to rename in place.',
  },
  { question: ORGANIZATION_FEATURES.en.sortingQuestion, answer: ORGANIZATION_FEATURES.en.sortingAnswer },
  MCP_FEATURES.en.faq,
  { question: DUPLICATE_FEATURES.en.faqQuestion, answer: DUPLICATE_FEATURES.en.faqAnswer },
  {
    question: 'How does folder monitoring work?',
    answer:
      'Choose a folder and a rename template, and Zush can process new supported files as they arrive. Monitored renames remain visible in Activity history and can be undone.',
  },
  {
    question: 'Does Zush work with Google Drive, Dropbox, and iCloud?',
    answer:
      "Yes. Zush doesn't connect to your cloud accounts — it renames files directly in the local folder your cloud app already keeps in sync, so there's nothing to authorize. This works with iCloud Drive, Google Drive, Dropbox, OneDrive, and Box on Mac, and with OneDrive, Google Drive, and Dropbox folders on Windows. Once renamed, the new name syncs to your other devices automatically.",
  },
  {
    question: 'Can I undo a rename?',
    answer:
      'Yes. Review suggestions before applying them, then use Activity history to restore original filenames if a batch needs to be reverted.',
  },
  {
    question: 'Is my data private?',
    answer:
      `Your original files stay on your device. Zush Cloud AI sends only the content needed for analysis, BYOK sends it to the provider you choose, and ${LOCAL_AI_MODES_SUMMARY} keep supported analysis on your computer without cloud processing.`,
  },
  {
    question: 'Is Zush safe to use?',
    answer:
      'Yes. Zush is a code-signed, Apple-notarized Mac app and a Microsoft Store app for Windows. It renames files on your computer, previews every batch before applying it, and can undo it from Rename History. Original files are not uploaded, and with LM Studio or Ollama no file content leaves your device.',
  },
  {
    question: 'Where can I download Zush safely?',
    answer:
      'Download Zush for Mac from zushapp.com, the Mac App Store, or Homebrew, and Zush for Windows from the Microsoft Store. Other sites that offer repackaged or "cracked" installers are not affiliated with Zush, and the app is free to try, so there is no reason to use them.',
  },
  {
    question: 'Can Zush rename files offline?',
    answer:
      `Yes. LM Studio and Ollama work offline after you configure a compatible local model. Both local modes are available on the free plan for supported files and share the ${APP_CONFIG.free_tier_limit}-rename limit with Zush Cloud AI and BYOK; PRO removes that limit.`,
  },
  {
    question: 'Is Zush free to try?',
    answer:
      `Yes. Zush includes ${APP_CONFIG.free_tier_limit} free AI renames with no credit card required, shared across ${AI_MODES_SUMMARY}, so you can test the full workflow before upgrading.`,
  },
  {
    question: 'How much does Zush PRO cost?',
    answer:
      `Zush PRO costs ${PRO_PRICING.monthly.label} per month or ${PRO_PRICING.oneTime.label} as a one-time purchase. Every mode — ${AI_MODES_SUMMARY} — is available within the ${APP_CONFIG.free_tier_limit}-rename free limit; both PRO plans remove that limit. Eligible purchases include a 14-day refund period.`,
  },
];
