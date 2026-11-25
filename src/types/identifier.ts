// ─── Types ───────────────────────────────────────────────────────────────────

export type IdentifierKind = 'CIN' | 'LLPIN' | 'UNKNOWN';

// ── CIN ──────────────────────────────────────────────────────────────────────

export interface NICInfo {
  code: string;        // full 5-digit NIC code as found in CIN
  division: string;    // first 2 digits
  title: string;       // human-readable division description
}

export interface StateInfo {
  code: string;        // 2-letter state code, e.g. "MH"
  name: string;        // "Maharashtra"
  roc: string;         // "ROC Mumbai / Pune"
}

export interface CompanyClassInfo {
  code: string;        // "PLC"
  name: string;        // "Public Limited Company"
  description: string; // longer description
}

export interface CINSegments {
  listing: string;         // 1 char
  nic: string;             // 5 chars
  state: string;           // 2 chars
  year: string;            // 4 chars
  classification: string;  // 3 chars
  regNum: string;          // 6 chars
}

export interface ParsedCIN {
  kind: 'CIN';
  raw: string;             // normalised (uppercased) string
  original: string;        // original user input (before normalisation)
  isValid: true;
  listingStatus: 'Listed' | 'Unlisted';
  listingChar: 'L' | 'U';
  nic: NICInfo;
  state: StateInfo;
  incorporationYear: number;
  companyClass: CompanyClassInfo;
  registrationNumber: string;
  segments: CINSegments;
}

// ── LLPIN ─────────────────────────────────────────────────────────────────────

export interface ParsedLLPIN {
  kind: 'LLPIN';
  raw: string;             // normalised (uppercased, with hyphen) string
  original: string;
  isValid: true;
  series: string;          // 3-letter alpha series, e.g. "AAA"
  sequence: string;        // 4-digit numeric part, e.g. "1234"
  governingAct: string;
  entityType: string;
}

// ── Errors ────────────────────────────────────────────────────────────────────

export interface ValidationError {
  kind: IdentifierKind;
  raw: string;             // normalised form attempted
  original: string;        // original user input
  isValid: false;
  errors: string[];        // specific error messages, one per segment problem
}

// ── Union ─────────────────────────────────────────────────────────────────────

export type ValidationResult = ParsedCIN | ParsedLLPIN | ValidationError;

// ── Analysis result (top-level for UI) ───────────────────────────────────────

export interface AnalysisResult {
  results: ValidationResult[];
  validCount: number;
  invalidCount: number;
  cinCount: number;
  llpinCount: number;
  durationMs: number;
}
