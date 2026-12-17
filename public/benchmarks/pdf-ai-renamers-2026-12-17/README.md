# AI PDF renamers: the same 9 PDFs

The [Zush PDF page](https://zushapp.com/rename-pdf-with-ai) shows the names from the first row below. This file has the results for every tool.

Names collected on 1 and 17 December 2026 and graded together on 17 December 2026. Zush ran this test for its own website, so it is not an independent review. The 9 PDFs are the PDF part of the [30-file Mac test of 1 December](../mac-ai-renamers-2026-12-01/README.md): 5 with a text layer and 4 scans without one.

Archived with the input files: Zenodo, DOI [10.5281/zenodo.25316463](https://doi.org/10.5281/zenodo.25316463), and [Hugging Face](https://huggingface.co/datasets/zushapp/pdf-ai-renamers-test-2026).

## Results

Each name was graded 0, 1 or 2, so the maximum is 18.

| Tool | Run | PDFs renamed | Score | Names graded 2 |
|---|---|---|---|---|
| Zush 3.32.4, Custom AI block for the date | 17 December | 9 | 17 | 8 |
| RenameClick 4.2.4 | 1 December | 9 | 17 | 8 |
| NameQuick 3.0.61 | 1 December | 9 | 17 | 8 |
| renamer.ai (web demo) | 17 December | 9 | 16 | 7 |
| Zush 3.32.4, default template | 17 December | 9 | 14 | 5 |
| Zush 3.28.0, default template | 1 December | 9 | 13 | 4 |
| renamed.to (web demo) | 17 December | 9 | 12 | 3 |
| Files Magic AI 2.1 | 1 December | 9 | 11 | 2 |
| Floxtop 1.25.0 (demo) | 1 December | 9 | 10 | 1 |
| FilesDesk 1.0.37 | 1 December | 4 | 6 | 2 |
| AI Renamer 1.10.0 | 1 December | 1 | 1 | 0 |

FilesDesk and AI Renamer did not name all 9 PDFs. FilesDesk used up its 15 free credits on the 30-file set. AI Renamer named one scanned PDF and failed on every text document.

## Settings

- **Zush, default template**: Smart template reset to factory values (AI Title only), language set to English, Zush Cloud AI, Pro license. All 9 names were ready about 4 seconds after the files were added.
- **Zush, Custom AI block for the date**: the same template plus a space and a Custom AI block with this instruction: "Find the main date printed or shown inside the file. Return only that date as YYYY-MM-DD, or YYYY-MM if only a month is shown. Do not use file system dates." Names were ready in about 4.5 seconds. All 8 documents with a printed date got it in the name. The resume has none, and Zush added none.
- **renamer.ai**: homepage demo, no account, Auto renaming, 9 files in one upload. All names appeared in under 20 seconds.
- **renamed.to**: demo on the PDF renamer page, no account, default rules, one file at a time, 3 to 5 seconds each. It also suggests a folder, listed in `results.csv`. Only the filename was graded, so a document type that appears in the folder and not in the name does not count.
- **Other apps**: settings and plans are described in the [Mac test](../mac-ai-renamers-2026-12-01/README.md). No extra naming blocks or rules were added in any tool except the Zush row that says so.

## How names were graded

- A grader that did not see the tool names scored all 86 names in one shuffled list.
- 2: the name contains every element listed for that document in `manifest.json` and nothing false. 1: an element is missing or wrong. 0: unusable.
- Casing, separators, word order and date format did not matter.
- Scores here can differ from the 1 December CSV, which was graded in a separate session.
- Files renamed by Zush were matched to the originals by SHA-256 after renaming. The web demos only suggest names.
- One run per tool on 9 fictional documents, so a difference of a point or two says little.

## Files

- `results.csv`: every tool and file, old name, new name, score and the grader's reason.
- `manifest.json`: the 9 PDFs with SHA-256, description and what a good name should contain. The files are in `../windows-ai-renamers-2026-11-25/inputs/`.
