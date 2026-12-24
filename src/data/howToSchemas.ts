import type { HowToData } from '@/utils/jsonLd';

export const HOW_TO_SCHEMAS: Record<string, HowToData> = {
  'sort-files-into-folders-with-ai-windows': {
    name: 'How to Sort Files into Folders Automatically on Windows 11 with AI',
    description:
      'Sort files into folders by content on Windows 11 and 10 with Zush: choose a destination, write folder rules in plain language, review the plan, and automate new files with Monitor.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Install Zush for Windows',
        text: 'Install Zush from the Microsoft Store. The first 50 AI renames are free.',
      },
      {
        name: 'Choose the destination folder',
        text: 'In the AI Rename tab, pick a Template, then use the Destination folder control below the Naming Blocks to keep the original location or choose a root folder.',
      },
      {
        name: 'Turn on Sort and write Folder rules',
        text: 'Click Sort, open Folder rules, and describe the grouping, for example “Group invoices by company and receipts by month.” Leave the field empty for Auto.',
      },
      {
        name: 'Review and apply the plan',
        text: 'Add files, wait for analysis and grouping, check the proposed folders and filenames, rename a folder if needed, then click Rename & sort.',
      },
      {
        name: 'Automate new files with Monitor',
        text: 'Save the destination and Folder rules in a Template, add Downloads or a scanner folder to Monitor, and assign the Template.',
      },
    ],
  },
  'batch-rename-files-windows-11': {
    name: 'How to Batch Rename Files in Windows 11',
    description:
      'Rename several files at once in File Explorer, use PowerRename for find-and-replace with a preview, or rename each file by its content with an AI renamer.',
    totalTime: 'PT5M',
    steps: [
      {
        name: 'Copy a few files into a test folder',
        text: 'Try any batch rename on copies first so you can check the result before touching the real folder.',
      },
      {
        name: 'Select the files in File Explorer',
        text: 'Open the folder, sort it the way the numbering should follow, and select the files with Ctrl+A or Ctrl+click.',
      },
      {
        name: 'Press F2 and type a name',
        text: 'Type the new name and press Enter. Windows adds (1), (2), (3) to each file. Press Ctrl+Z right away to undo.',
      },
      {
        name: 'Use PowerRename for patterns',
        text: 'Right-click the selection, choose Rename with PowerRename, enter Search for and Replace with values, check the preview, and click Apply.',
      },
      {
        name: 'Use an AI renamer for descriptive names',
        text: 'Drag the files into Zush, pick a Template, review the suggested names, and click Rename. Rename History can restore the batch later.',
      },
    ],
  },
  'rename-photos-by-date-windows': {
    name: 'How to Rename Photos by Date Taken on Windows',
    description:
      'Use PowerRename with EXIF date taken variables to put the capture date at the start of every photo filename on Windows 11 or 10.',
    totalTime: 'PT5M',
    steps: [
      {
        name: 'Install Microsoft PowerToys',
        text: 'Install PowerToys from the Microsoft Store and make sure PowerRename is turned on in its settings.',
      },
      {
        name: 'Open PowerRename on your photos',
        text: 'Select the photos in File Explorer, right-click, and choose Rename with PowerRename.',
      },
      {
        name: 'Switch to EXIF metadata',
        text: 'Turn on Use regular expressions and set the metadata source to EXIF/XMP.',
      },
      {
        name: 'Add the date taken to the start of each name',
        text: 'Search for ^ and replace with $DATE_TAKEN_YYYY-$DATE_TAKEN_MM-$DATE_TAKEN_DD_ so the original name stays at the end and names stay unique.',
      },
      {
        name: 'Check the preview and apply',
        text: 'Look for photos without a date taken in the preview, exclude them, then click Apply.',
      },
    ],
  },
  'batch-rename-epub-fb2-files': {
    name: 'How to Batch Rename EPUB and FB2 Files by Author and Title',
    description:
      'Use the Zush Books template to build author and title filenames for EPUB, FB2, and FB2.ZIP files, review the preview, and apply the batch with rename history available.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Copy a small ebook test batch',
        text: 'Put five to ten EPUB, FB2, or FB2.ZIP files with different naming problems into a test folder.',
      },
      {
        name: 'Add the folder to Zush',
        text: 'Open AI Rename and add the test folder so Zush can read the available ebook metadata and content.',
      },
      {
        name: 'Select the Books template',
        text: 'Choose the Books template and arrange the Author and Book Title blocks in the order you want.',
      },
      {
        name: 'Review every proposed filename',
        text: 'Check author order, title length, punctuation, missing data, and duplicate names in the preview.',
      },
      {
        name: 'Rename the batch',
        text: 'Apply the reviewed names and keep rename history available until the files and related reader workflows have been verified.',
      },
    ],
  },
  'rename-pdf-files-automatically': {
    name: 'How to Automatically Rename PDF Files with AI',
    description:
      'Test a content-aware PDF naming pattern on a representative batch, review the proposed names, then use folder monitoring for recurring documents.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Choose a narrow PDF intake folder',
        text: 'Start with Downloads, scanner output, or a dedicated PDF Inbox where similar documents arrive under weak filenames.',
      },
      {
        name: 'Test 10 to 20 representative PDFs',
        text: 'Include text PDFs, scans, recurring documents, and edge cases so the naming pattern is tested before monitoring begins.',
      },
      {
        name: 'Build a stable naming pattern',
        text: 'Use reliable fields such as date, vendor, document type, invoice number, or subject, and keep the pattern short enough to scan.',
      },
      {
        name: 'Review the proposed filenames',
        text: 'Check extracted names, dates, document types, duplicate handling, and low-confidence scans before applying the batch.',
      },
      {
        name: 'Apply the batch with rollback available',
        text: 'Rename the reviewed files and keep rename history available until the documents have been verified.',
      },
      {
        name: 'Enable folder monitoring',
        text: 'Assign the tested pattern to the intake folder so new PDFs follow the same convention as they arrive.',
      },
    ],
  },
  'rename-pdf-files-with-ai-mac': {
    name: 'How to Rename PDF Files with AI on Mac',
    description:
      'Stage the badly named PDFs, test one content-aware naming pattern on a small batch, review the results, and keep rollback available.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Create a staging folder',
        text: 'Move only the poorly named PDFs into a separate folder so clean files and unrelated documents stay outside the batch.',
      },
      {
        name: 'Choose one naming pattern',
        text: 'Combine the document type, date, party, or subject in the order you would use when searching in Finder or Spotlight.',
      },
      {
        name: 'Test and review a representative batch',
        text: 'Start with 10 to 20 scans, invoices, forms, and reports, then verify every proposed filename and collision.',
      },
      {
        name: 'Apply the names and retain history',
        text: 'Apply the reviewed batch and keep the rename history until the documents and naming pattern have been verified.',
      },
    ],
  },
  'how-to-organize-downloads-folder-mac': {
    name: 'How to Organize the Downloads Folder on Mac',
    description:
      'Treat Downloads as an inbox: delete obvious junk, move active files, fix weak filenames, review old leftovers, and repeat weekly.',
    totalTime: 'PT5M',
    steps: [
      {
        name: 'Sort by Date Added',
        text: 'Open Downloads in Finder and sort by Date Added so the newest inflow is easy to review first.',
      },
      {
        name: 'Delete obvious junk',
        text: 'Remove duplicate installers, abandoned exports, and files you can safely download again.',
      },
      {
        name: 'Move active files',
        text: 'Move important items into Action, Reference, or the permanent project, client, or finance folder where they belong.',
      },
      {
        name: 'Rename weak files',
        text: 'Give valuable screenshots, PDFs, images, and documents names that will make sense in Finder and Spotlight later.',
      },
      {
        name: 'Review old leftovers',
        text: 'Archive or delete files that no longer have a purpose, then repeat the same five-minute review each week.',
      },
    ],
  },
  'digital-asset-management-designers-mac': {
    name: 'How to Set Up Digital Asset Management for a Mac Design Project',
    description:
      'Create a repeatable project structure, naming pattern, status tags, version archive, handoff folder, and a narrow automation rule.',
    totalTime: 'PT30M',
    steps: [
      {
        name: 'Create the project folders',
        text: 'Create source, exports, references, handoff, and archive folders so each asset type has one clear home.',
      },
      {
        name: 'Write one naming pattern',
        text: 'Combine the project, asset type, description, and version or state in one documented filename pattern.',
      },
      {
        name: 'Choose status tags',
        text: 'Use named Finder tags such as In review, Approved, and Reference for workflow states that should not change file location.',
      },
      {
        name: 'Move replaced versions to the archive',
        text: 'Keep one current asset in the source folder and move older versions into archive so the active file is unambiguous.',
      },
      {
        name: 'Prepare the handoff folder',
        text: 'Export a representative asset and confirm that another person can identify its component, size, state, and format without opening it.',
      },
      {
        name: 'Automate one repeated inflow',
        text: 'Monitor only the export or screenshot folder where weak filenames repeat, and keep the rest of the project manual until needed.',
      },
    ],
  },
  'digital-photo-organization-mistakes-to-avoid': {
    name: 'How to Recover a Disorganized Digital Photo Library',
    description:
      'Protect the library, choose one small batch, separate originals and exports, merge duplicates, apply one naming rule, and repeat.',
    totalTime: 'PT20M',
    steps: [
      {
        name: 'Confirm an independent backup',
        text: 'Protect the original library before moving, merging, deleting, or renaming a large number of photos.',
      },
      {
        name: 'Choose one small batch',
        text: 'Limit the session to the latest import, one event, one client project, or one month of photos.',
      },
      {
        name: 'Separate originals and exports',
        text: 'Keep master photos apart from edits, screenshots, and resolution variants so intentional copies are not removed.',
      },
      {
        name: 'Merge exact duplicates',
        text: 'Remove exact duplicates before making subjective decisions about burst shots, edits, or different resolutions.',
      },
      {
        name: 'Apply one naming rule',
        text: 'Test a predictable date, event, subject, and sequence pattern on a representative set and keep rollback available.',
      },
      {
        name: 'Schedule the next short session',
        text: 'Stop after the bounded batch and repeat the same process next week instead of expanding into a full-library cleanup.',
      },
    ],
  },
  'automatically-rename-invoices-ai': {
    name: 'How to Automatically Rename Invoices with AI',
    description:
      'Use Zush on Mac or Windows to extract invoice fields, apply a reusable naming template, review the batch, and monitor the incoming folder.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Copy a small invoice test batch',
        text: 'Start with 10 to 20 representative invoice PDFs and scans, and keep the originals in a backup folder while you test the workflow.',
      },
      {
        name: 'Add the invoices to Zush',
        text: 'Open the Zush invoice renamer and add the files or folder so text PDFs and scanned documents can be analyzed.',
      },
      {
        name: 'Build an invoice naming template',
        text: 'Combine the invoice date, vendor, invoice number, amount, and currency with Naming Blocks and optional Custom AI Blocks.',
      },
      {
        name: 'Review every proposed filename',
        text: 'Check vendor spelling, invoice date, invoice number, amount, currency, and duplicate-name handling before applying changes.',
      },
      {
        name: 'Apply the batch with undo available',
        text: 'Apply the reviewed names and keep rename history available so the complete batch can be reverted if the template needs another pass.',
      },
      {
        name: 'Monitor the incoming folder',
        text: 'Assign the tested template to folder monitoring so new invoices use the same naming convention as they arrive.',
      },
    ],
  },
  'rename-scanned-documents-automatically': {
    name: 'How to Set Up a Scanner Folder with Readable Filenames',
    description:
      'Use Zush on Mac or Windows to read scans with AI vision, apply a document-type naming convention, review the batch, and monitor the scanner folder.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Copy a small test batch of scans',
        text: 'Start with 10 to 20 representative scanned PDFs and keep the originals in a backup folder while you tune the workflow.',
      },
      {
        name: 'Add the scans to Zush',
        text: 'Drop the files or folder into Zush so image-only scans are read with AI vision and text PDFs are read directly.',
      },
      {
        name: 'Build a scan naming template',
        text: 'Combine the document date, document type, and vendor or party with Naming Blocks, plus a Custom AI Block for any custom field.',
      },
      {
        name: 'Review every proposed filename',
        text: 'Check document types, party spellings, and dates in the preview, and hand-name any illegible scans the AI flagged with generic titles.',
      },
      {
        name: 'Apply the batch with undo available',
        text: 'Apply the reviewed names and keep rename history available so the batch can be reverted if the template needs another pass.',
      },
      {
        name: 'Monitor the scanner folder',
        text: 'Assign the tested template to folder monitoring so every new scan is renamed to the same convention as it arrives.',
      },
    ],
  },
  'rename-files-with-ollama-mac': {
    name: 'How to Rename Files with Ollama on Mac',
    description:
      'Set up Ollama in Zush on Mac with a vision-capable local model and a small test batch before using it on important folders.',
    totalTime: 'PT10M',
    steps: [
      {
        name: 'Install Ollama',
        text: 'Download Ollama for macOS, install it, and open the app once so the local Ollama service can run on your Mac.',
      },
      {
        name: 'Pull a vision model',
        text: 'Open Terminal and pull the recommended model: ollama pull gemma4:e4b on an Apple Silicon Mac with at least 16 GB of memory, or ollama pull qwen3.5:4b on any other Mac.',
      },
      {
        name: 'Confirm Ollama is running',
        text: 'Run ollama list to confirm the model is installed. If Zush cannot connect, start Ollama or run ollama serve.',
      },
      {
        name: 'Select Ollama in Zush',
        text: 'Open Zush Settings, choose AI Modes, select Ollama, refresh the model list, then select and test the model you pulled.',
      },
      {
        name: 'Test with a small batch',
        text: 'Rename a small folder of sample files first, review every proposed filename, and only then use Ollama on larger folders.',
      },
    ],
  },
  'batch-rename-files-on-mac-complete-guide': {
    name: 'How to Use Finder Rename Items on Mac',
    description:
      "Use Finder's built-in Rename Items dialog to rename multiple files at once on macOS. Works on any Mac with macOS Yosemite (10.10) or later, no installation required.",
    totalTime: 'PT2M',
    steps: [
      {
        name: 'Select the files',
        text: 'Open the folder containing the files you want to rename. Press Cmd+A to select all, Shift+click to pick a range, or Cmd+click to choose individual files.',
      },
      {
        name: 'Open the rename dialog',
        text: 'Right-click any selected file and choose "Rename..." from the context menu. You can also use the Finder menu: File > Rename.',
      },
      {
        name: 'Choose your rename mode',
        text: 'Pick one of three modes from the dropdown: Replace Text (find and replace), Add Text (prepend or append text), or Format (replace the name with a base plus a sequential number or date).',
      },
      {
        name: 'Configure and preview',
        text: 'Fill in the fields. Finder shows a live preview of the new filenames so you can verify the rule before applying it.',
      },
      {
        name: 'Click Rename',
        text: 'Apply the rename to all selected files at once. If something looks wrong, press Cmd+Z immediately to undo the entire batch.',
      },
    ],
  },
  'best-ways-to-organize-photos-on-mac': {
    name: 'How to Organize Photos on Mac in 7 Steps',
    description:
      'Choose Apple Photos for a personal library or Finder folders for a portable archive. Verify a backup, review names where needed, and use dates, tags, and retrieval tests to keep photos findable.',
    steps: [
      {
        name: 'Choose the library and back it up',
        text: 'Use Apple Photos for personal libraries or Finder folders for direct file access. Verify a backup before reorganizing.',
      },
      {
        name: 'Review names where needed',
        text: 'Zush can suggest descriptive names for loose photos and exports. Test copies first; leave catalog-managed originals in their existing workflow.',
      },
      {
        name: 'Create one durable structure',
        text: 'Use a Year/Month/Event or Year/Project folder structure instead of adding new folders whenever the library feels messy.',
      },
      {
        name: 'Keep dates portable',
        text: 'Include the capture or project date in important filenames so the context survives exports, sharing, and folder moves.',
      },
      {
        name: 'Use a small tag vocabulary',
        text: 'Reserve Finder tags for status, client, or project labels that need to work across folders.',
      },
      {
        name: 'Test retrieval',
        text: 'Search for a real photo in Spotlight without browsing folders. If you cannot find it, improve the filename or metadata.',
      },
      {
        name: 'Back up with the 3-2-1 rule',
        text: 'Keep three copies of the photo library on two storage types, with one copy stored off-device or off-site.',
      },
    ],
  },
};
