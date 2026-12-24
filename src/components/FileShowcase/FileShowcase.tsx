import styles from "./FileShowcase.module.scss";

export interface FileItem {
  before: string;
  after: string;
  img?: string;
  type: "image" | "design" | "doc" | "sheet" | "slides" | "pdf" | "video" | "audio";
  label?: string;
}

/** Example file names per locale; platform pages reuse them as sample names. */
export interface Slide {
  files: FileItem[];
}

export interface ShowcaseFile {
  before: string;
  after: string;
  /** Crop of the file itself, 720x389. */
  img?: string;
  alt?: string;
  /** What the file says, for audio and other files without a picture. */
  excerpt?: string;
}

/** Hero cards: what is inside each file, its old name, and its full new name. */
const FileShowcase = ({ files }: { files: ShowcaseFile[] }) => (
  <ul className={styles.FileShowcase}>
    {files.map((file) => (
      <li key={file.before} className={styles.FileCard}>
        {file.img ? (
          <img
            src={file.img}
            alt={file.alt ?? ""}
            className={styles.FileCard__Image}
            width={720}
            height={389}
            loading="eager"
            decoding="async"
          />
        ) : (
          <p className={styles.FileCard__Excerpt} lang="en">{file.excerpt}</p>
        )}
        <div className={styles.FileCard__Content}>
          <div className={styles.FileCard__Before}>{file.before}</div>
          <div className={styles.FileCard__After}>{file.after}</div>
        </div>
      </li>
    ))}
  </ul>
);

export default FileShowcase;
