/**
 * Corpus-level counts extracted from the first two lines of the source file.
 */
export interface SubtlexMetadata {
  /** Total number of characters in the corpus. */
  totalCharacterCount: number | null;
  /** Number of subtitle contexts/documents in the corpus. */
  contextNumber: number | null;
}

/**
 * One frequency row from SUBTLEX-CH-WF using the original source headers.
 */
export interface SubtlexRow {
  /** Chinese word token (or symbol) represented by this row. */
  Word: string;
  /** Raw word frequency count in the corpus. */
  WCount: number;
  /** Frequency per million characters. */
  "W/million": number;
  /** Log-transformed word count. */
  logW: number;
  /** Context/document frequency count. */
  "W-CD": number;
  /** Context/document frequency percentage. */
  "W-CD%": number;
  /** Log-transformed context/document frequency. */
  "logW-CD": number;
}

/**
 * Full parsed SUBTLEX-CH-WF payload exported by this package.
 */
export interface SubtlexChWfDataset {
  /** Corpus-level metadata. */
  metadata: SubtlexMetadata;
  /** Original column headers in source order. */
  headers: string[];
  /** Parsed frequency rows. */
  data: SubtlexRow[];
}

declare const subtlexChWf: SubtlexChWfDataset;
export default subtlexChWf;
