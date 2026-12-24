import FeatureLandingPage from '@/components/FeatureLandingPage';
import { buildFeaturePageJsonLd } from '@/utils/jsonLd';

const faqItems = [
  {
    question: 'How do I automatically rename screenshots on Mac and Windows with AI?',
    answer:
      'Use Zush on macOS 15+ or Windows 10/11 and enable folder monitoring on your Screenshots folder (macOS Desktop/Screenshots or Windows Pictures\Screenshots). Zush uses AI vision to read the visible app, UI, error message, or page and replaces timestamp names like Screenshot 2026-09-01.png in about 2 seconds per file, with full Rename History undo. You get 50 free renames with no account required, plus optional offline AI via Ollama or LM Studio.',
  },
  {
    question: 'What does an AI screenshot renamer do?',
    answer:
      'An AI screenshot renamer reads the visible app, page, text, chart, error, or conversation in each capture and turns a timestamp filename into a descriptive name. Zush can process an existing batch or monitor a screenshot folder for new captures.',
  },
  {
    question: 'Can Zush automatically rename Snipping Tool and macOS screenshots?',
    answer:
      'Yes. Point folder monitoring at Pictures\Screenshots on Windows, the macOS Screenshots folder, Downloads, or another capture folder. Zush names each new screenshot from what it shows and keeps the change in rename history.',
  },
  {
    question: 'Can Zush automatically rename screenshots as I take them?',
    answer:
      'Yes. Zush can monitor your Screenshots folder (or any folder you choose) and automatically rename new files as they appear. Just enable folder monitoring and every new screenshot gets an AI-generated name within seconds.',
  },
  {
    question: 'Does it work with default screenshot naming formats?',
    answer:
      'Absolutely. Zush recognizes generic timestamp-based screenshot filenames and replaces them with content-based names. It also works with screenshots from any other tool that saves to a watched folder.',
  },
  {
    question: 'What if I take multiple screenshots of the same app?',
    answer:
      'Zush analyzes the actual content of each screenshot, so even multiple captures of the same app will get distinct names based on what is shown. A Slack conversation screenshot and a Slack settings screenshot will receive different, descriptive filenames.',
  },
  {
    question: 'Can I use Zush for screenshots saved as different formats?',
    answer:
      'Yes. Whether your screenshots are saved as PNG, JPG, or any other image format, Zush handles them all. You can change your preferred screenshot format and Zush will still work seamlessly.',
  },
  {
    question: 'How does this help with bug reporting?',
    answer:
      'When you attach screenshots to bug reports, descriptive filenames like "checkout-page-broken-layout-mobile.png" give immediate context to developers. It saves time explaining what each screenshot shows and makes issue trackers much easier to search.',
  },
];

const jsonLd = buildFeaturePageJsonLd({
  howTo: {
    name: 'Rename screenshots automatically on Mac and Windows',
    description:
      'Use Zush to automatically rename screenshots on Mac and Windows based on their visual content using AI.',
    steps: [
      {
        name: 'Set up folder monitoring',
        text: 'Point Zush at your Screenshots folder (or any folder where screenshots land). Zush will watch for new files and rename them automatically.',
      },
      {
        name: 'AI reads the screenshot content',
        text: 'When a new screenshot appears, Zush uses AI vision to identify the app, UI elements, text, and context shown in the image.',
      },
      {
        name: 'Screenshot is renamed instantly',
        text: 'The generic timestamp-based name is replaced with a descriptive name that reflects what the screenshot actually shows. No manual intervention needed.',
      },
    ],
  },
  faqItems,
  page: {
    pagePath: '/rename-screenshots-with-ai',
    description:
      'AI screenshot renamer that replaces generic screenshot timestamps with descriptive filenames and can auto-rename new captures in watched folders.',
    featureList: [
      'Rename screenshots by visible app and on-screen content',
      'Automatic folder monitoring for new screenshots',
      'Batch rename existing screenshot archives',
      'Support for PNG, JPG, and downloaded image captures',
      'Useful filenames for bug reports and design references',
      'Undo and review before apply',
    ],
  },
});

const RenameScreenshotsWithAI = () => (
  <FeatureLandingPage
    h1="Rename Screenshots with AI"
    h1Accent="Rename Screenshots"
    category="screenshot"
    definitionTitle="What Is AI Screenshot Renaming?"
    definitionText="Zush is an AI screenshot renamer for Mac and Windows that replaces generic timestamp names with searchable titles based on the visible app, page, error, chart, or conversation. Batch rename an existing screenshot archive or monitor macOS Screenshots and Windows Pictures\Screenshots automatically—50 free renames, preview and undo, cloud or offline AI."
    faqItems={faqItems}
    directAnswerSection={{
      heading: 'How does automatic screenshot renaming work?',
      answer:
        'Zush watches the folder where screenshots arrive, reads the visible content of each image, and proposes a descriptive filename. You can review names before applying a batch and undo any rename from history.',
      steps: [
        'Add Pictures\Screenshots, the macOS Screenshots folder, Downloads, or an existing screenshot archive.',
        'Choose a template and let Zush identify the app, page, error, chart, or conversation shown.',
        'Review the proposed names, apply the batch, and keep folder monitoring on for new captures.',
      ],
    }}
    relatedPages={[
      { title: 'AI File Organizer', href: '/ai-file-organizer' },
      { title: 'Batch Rename Files with AI', href: '/batch-rename-files' },
      { title: 'Rename Photos with AI', href: '/rename-photos-with-ai' },
      { title: 'Rename PDFs with AI', href: '/rename-pdf-with-ai' },
      { title: 'AI file renamer for Mac', href: '/mac' },
      { title: 'AI file renamer for Windows', href: '/windows' },
    ]}
    relatedBlogPosts={[
      { title: 'How to Rename Screenshots Automatically on Mac', href: 'rename-screenshots-automatically-mac' },
      { title: 'How to Rename Screenshots Automatically on Windows', href: 'rename-screenshots-automatically-windows' },
      { title: 'Screenshot Naming Conventions on macOS', href: 'screenshot-naming-conventions-macos' },
    ]}
    jsonLd={jsonLd}
  />
);

export default RenameScreenshotsWithAI;
