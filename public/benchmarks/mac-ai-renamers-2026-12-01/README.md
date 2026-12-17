# AI file renamers on Mac: seven apps, one 30-file set

Run on 1 December 2026 on a MacBook with Apple M5 and 16 GB of RAM, macOS 26.6.2, natively, not in a virtual machine. NameQuick ran the same day on a second Apple M5 MacBook Pro (24 GB, macOS 27.2.1); the reason is under "How it was measured". Zush ran this test for its own website, so it is not an independent review. Every app got the same 30 files as the [Windows test of 25 November](../windows-ai-renamers-2026-11-25/README.md), its default settings with English output, and a score against the published [Zush methodology](https://zushapp.com/methodology).

## Results

| App (version) | Files renamed out of 30 | Accuracy (35%) | Consistency (20%) | Automation (15%) | Safety (15%) | Operational fit (15%) | Total / 100 |
|---|---|---|---|---|---|---|---|
| Zush 3.28.0 | 30 | 8.3 | 10 | 10 | 10 | 10 | **94.1** |
| NameQuick 3.0.61 | 28 | 8.7 | 6 | 5 | 10 | 10 | 80.0 |
| RenameClick 4.2.4 | 27 | 8.3 | 8 | 5 | 7 | 7 | 73.6 |
| Files Magic AI 2.1 | 20 | 5.2 | 6 | 9 | 10 | 8 | 70.7 |
| FilesDesk 1.0.37 | 15 | 4.3 | 8 | 6 | 8 | 3 | 56.6 |
| Floxtop 1.25.0 (demo) | 18 | 3.3 | 8 | 4 | 5 | 8 | 53.0 |
| AI Renamer 1.10.0 | 10 | 2.8 | 8 | 3 | 4 | 4 | 42.3 |

Each criterion is scored from 0 to 10. Accuracy is the average blind grade of all 30 files: a file the tool rejected, skipped or did not process scores 0. Every other criterion consists of five checks worth 2 points each, listed in `rubric-scores.json`. Totals are rounded half up to one decimal.

## What happened in each app

- **Zush** (direct download, Developer ID, native Apple Silicon, no account, Pro license). It took all 30 files in one drop and showed every name in about 5 to 7 seconds, before anything changed on disk. Applying took 0.11 seconds. It named all 4 scanned PDFs without a text layer and all RAW and HEIC photos. Undo All asked for confirmation and restored all 30 names in 0.32 seconds, checked by SHA-256. The default template is AI Title only, so 6 of 20 document names carried a month and the rest had no date. With the macOS language set to Russian, the template language on Auto produced Russian names; that batch was cleared before renaming and the template language set to English.
- **NameQuick** (native Apple Silicon, free tier of 30 renames, no email). Choose Files took all 30, and Quick Rename started on its own with names written to disk as they arrived, about 45 seconds for all of them. A "Review first" setting exists; the default renames straight away. It set both screenshots aside as junk and left them unrenamed, and named the other 28, scans and RAW files included. 14 of 18 renamed documents carried a date, in four different formats (`2026-11-04`, `2026-10`, `November 2, 2026`, `Nov 21`), and casing was mixed. "Undo last run" restored all 28 names in one click, checked by SHA-256.
- **RenameClick** (Electron, native Apple Silicon, no account). AI needs your own API key or a 3.67 GB on-device download; we used an OpenAI key. It skipped the 3 RAW files without a message and named the other 27 in 84 seconds, with a preview first. The toolbar Undo reverted the whole batch in one click. There is no per-file undo.
- **Files Magic AI** (native Apple Silicon, free tier of 25 renames). It accepted 27 files and skipped the 3 RAW. The review screen came up in under a minute with 20 documents ticked; 7 photos were marked REVIEW at low confidence and left unticked, so the default run renamed the 20 documents only. 15 of 20 names start with a date, mostly YYYY-MM-DD, and amounts and reference numbers are kept. With the app language on "Same as Mac" it wrote one name half in Russian; the language was set to English and the files analyzed again before renaming. "Revert all 20" restored the batch in one click.
- **FilesDesk** (native Apple Silicon, account required). It skipped the 3 RAW files with a message. The free tier has 15 credits, so it analyzed the first 15 of 27 accepted files in about 57 seconds and left 12 unanalyzed. Undo works per file only (15 clicks).
- **Floxtop** (demo, native Apple Silicon, 100 files a month). Apple Intelligence was turned on for this run. AI Rename is a button on each file, one file at a time at about 10 seconds each, then Apply per file. 27 of 30 rows offered it; the RAW files and both spreadsheets were classified by name only. Three photos without text came back with "No suggestion available - Not enough content". Names follow Company_About_Date, are cut at about 50 characters, and take the date from the file's creation time unless you change the date source. Edit > Undo did not revert renames; per-file revert works by clicking the original name.
- **AI Renamer** (native Apple Silicon, Google sign-in first, 10 free credits). It named 7 photos, 2 photos of paper and 1 scanned PDF. Every text document failed with a red bar and no error text, the same pattern as on Windows. Rename All stayed disabled until the 20 failed rows were removed by hand. It has no undo; History lists names only. Default names are kebab-case and 24 characters or shorter.

## Test set

- The same 30 files as the Windows renamer test: 20 fictional documents made for the test (5 text PDFs, 4 scanned PDFs with no text layer, 3 DOCX, 2 XLSX, 2 screenshots, 2 phone photos of paper, 1 RTF, 1 TXT) and 10 photos (3 RAW from [raw.pixls.us](https://raw.pixls.us/) under CC0, 4 JPG, 3 HEIC).
- `manifest.json` lists every file with its SHA-256, licence, source and ground truth. The files themselves are in `../windows-ai-renamers-2026-11-25/inputs/`; the RAW files are linked from the manifest.

## How it was measured

- A fresh copy of the set for every app, in a dedicated test folder. File lists were captured with SHA-256 before and after each run and after undo, so renames and restores were checked by content.
- Every app was set to English output. Several apps follow the macOS language by default, and the test Mac runs in Russian; where that happened, the Russian result was discarded before anything was renamed.
- Times come from on-screen timers where the app has one, otherwise from polling the folder and from screenshots. Use them to compare apps inside this setup.
- Accuracy: a separate grader that never saw which app produced which name scored each name 0, 1 or 2 against the ground truth (`results.csv`). NameQuick's names were graded in a second session with the same instructions.
- NameQuick: the first run on the main Mac was discarded after a tester error (the same files were dropped twice and the second drop used up the free renames). The scored run used a second Mac with its own free counter.
- Competitors ran on free tiers, except RenameClick, which only works with your own API key, and Floxtop, which ran as its demo. Zush ran on Pro; its free tier has the same features and 50 free renames.

## Files

- `results.csv`: every app and file, old name, new name, blind score and the grader's reason.
- `rubric-scores.json`: weights, every check per app, and the totals.
- `manifest.json`: the test set.
