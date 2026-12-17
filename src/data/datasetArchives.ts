/**
 * Public archives of Zush datasets (Zenodo DOIs and Hugging Face mirrors).
 * Index and Windows run published 2026-11-27, Mac run 2026-12-07,
 * PDF and screenshot runs 2026-12-17. Zenodo files are frozen; new data means a new version.
 */

export interface DatasetArchive {
  /** Version DOI, without the https://doi.org/ prefix. */
  doi: string;
  doiUrl: string;
  zenodoUrl: string;
  huggingFaceUrl: string;
}

export const INDEX_ARCHIVE: DatasetArchive = {
  doi: '10.5281/zenodo.24574921',
  doiUrl: 'https://doi.org/10.5281/zenodo.24574921',
  zenodoUrl: 'https://zenodo.org/records/24574921',
  huggingFaceUrl: 'https://huggingface.co/datasets/zushapp/zush-file-renaming-index-2026',
};

export const WINDOWS_RENAMERS_ARCHIVE: DatasetArchive = {
  doi: '10.5281/zenodo.24574947',
  doiUrl: 'https://doi.org/10.5281/zenodo.24574947',
  zenodoUrl: 'https://zenodo.org/records/24574947',
  huggingFaceUrl: 'https://huggingface.co/datasets/zushapp/windows-ai-renamers-test-2026',
};

/** Mac renamer and sorter runs of 1 December 2026, archived together. */
export const MAC_TEST_ARCHIVE: DatasetArchive = {
  doi: '10.5281/zenodo.24925548',
  doiUrl: 'https://doi.org/10.5281/zenodo.24925548',
  zenodoUrl: 'https://zenodo.org/records/24925548',
  huggingFaceUrl: 'https://huggingface.co/datasets/zushapp/mac-ai-renamers-sorters-test-2026',
};

/** Nine AI renamers on the same 9 PDFs, 17 December 2026. */
export const PDF_TEST_ARCHIVE: DatasetArchive = {
  doi: '10.5281/zenodo.25316463',
  doiUrl: 'https://doi.org/10.5281/zenodo.25316463',
  zenodoUrl: 'https://zenodo.org/records/25316463',
  huggingFaceUrl: 'https://huggingface.co/datasets/zushapp/pdf-ai-renamers-test-2026',
};

/** Three Mac screenshot organizers on the same 16 screenshots, 17 December 2026. */
export const SCREENSHOT_TEST_ARCHIVE: DatasetArchive = {
  doi: '10.5281/zenodo.25316465',
  doiUrl: 'https://doi.org/10.5281/zenodo.25316465',
  zenodoUrl: 'https://zenodo.org/records/25316465',
  huggingFaceUrl: 'https://huggingface.co/datasets/zushapp/mac-screenshot-organizers-test-2026',
};
