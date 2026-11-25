/**
 * cinParser.ts
 *
 * Validates and parses a Corporate Identification Number (CIN).
 *
 * CIN Format (21 characters):
 *   [1]   Listing Status  — L (Listed) | U (Unlisted)
 *   [2-6] NIC Code        — 5 numeric digits (industry classification)
 *   [7-8] State Code      — 2 alpha chars (Indian state/UT code)
 *   [9-12] Year           — 4 numeric digits (incorporation year)
 *   [13-15] Company Type  — 3 alpha chars (company classification code)
 *   [16-21] Reg Number    — 6 numeric digits (ROC sequential number)
 *
 * Source: Ministry of Corporate Affairs (MCA), Companies Act 2013.
 * This is SYNTACTIC validation only — not MCA registry verification.
 */

import { ParsedCIN, ValidationError } from '../types/identifier';
import { STATE_CODES } from '../data/stateCodes';
import { COMPANY_CODES } from '../data/companyCodes';
import { getNICDescription } from '../data/nicDivisions';

const CIN_LENGTH = 21;
const MIN_YEAR = 1800; // pre-independence companies exist
const MAX_YEAR = new Date().getFullYear();

/** Full structural regex — only used as a quick pre-check */
const CIN_REGEX = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;

/**
 * Parse and validate a CIN string.
 * @param original  The raw token as entered by the user (before uppercasing).
 * @returns         ParsedCIN on success, ValidationError on failure.
 */
export function parseCIN(original: string): ParsedCIN | ValidationError {
  const raw = original.trim().toUpperCase();
  const errors: string[] = [];

  // ── Length check ────────────────────────────────────────────────────────────
  if (raw.length !== CIN_LENGTH) {
    errors.push(
      `Length mismatch: received ${raw.length} character${raw.length !== 1 ? 's' : ''} ` +
      `instead of the statutory 21 characters required for a valid Indian CIN.`
    );
    // We can still try to validate individual segments if length is close,
    // but if length is very different, segment offsets will be meaningless.
    if (Math.abs(raw.length - CIN_LENGTH) > 4) {
      return { kind: 'CIN', raw, original, isValid: false, errors };
    }
  }

  // ── Extract segments (best-effort even if length is off) ──────────────────
  const listingChar = raw.charAt(0);
  const nicCode     = raw.substring(1, 6);
  const stateCode   = raw.substring(6, 8);
  const yearStr     = raw.substring(8, 12);
  const classCode   = raw.substring(12, 15);
  const regNumber   = raw.substring(15, 21);

  // ── Segment validation (collect ALL errors, don't short-circuit) ───────────

  // 1. Listing status
  if (listingChar !== 'L' && listingChar !== 'U') {
    errors.push(
      `Invalid listing character '${listingChar || '(empty)'}' at position 1. ` +
      `Must be 'L' (Listed on a stock exchange) or 'U' (Unlisted).`
    );
  }

  // 2. NIC code — must be 5 digits
  if (!/^\d{5}$/.test(nicCode)) {
    errors.push(
      `Invalid NIC industry code '${nicCode}' at positions 2–6. ` +
      `Must be exactly 5 numeric digits.`
    );
  }

  // 3. State code — must be a known 2-letter code
  const stateRecord = STATE_CODES[stateCode];
  if (!stateRecord) {
    errors.push(
      `Unrecognised state code '${stateCode}' at positions 7–8. ` +
      `Must be a valid 2-letter Indian State or Union Territory code ` +
      `(e.g. MH, KA, DL, TN, GJ).`
    );
  }

  // 4. Incorporation year
  if (!/^\d{4}$/.test(yearStr)) {
    errors.push(
      `Invalid incorporation year '${yearStr}' at positions 9–12. ` +
      `Must be a 4-digit numeric year.`
    );
  } else {
    const year = parseInt(yearStr, 10);
    if (year < MIN_YEAR || year > MAX_YEAR) {
      errors.push(
        `Incorporation year '${yearStr}' at positions 9–12 is out of range. ` +
        `Must be between ${MIN_YEAR} and ${MAX_YEAR}.`
      );
    }
  }

  // 5. Company classification
  const classRecord = COMPANY_CODES[classCode];
  if (!classRecord) {
    errors.push(
      `Unrecognised company classification '${classCode}' at positions 13–15. ` +
      `Known codes: ${Object.keys(COMPANY_CODES).join(', ')}.`
    );
  }

  // 6. ROC registration number — must be 6 digits
  if (!/^\d{6}$/.test(regNumber)) {
    errors.push(
      `Invalid ROC registration number '${regNumber}' at positions 16–21. ` +
      `Must be exactly 6 numeric digits.`
    );
  }

  // ── If any errors, return failure ─────────────────────────────────────────
  if (errors.length > 0) {
    return { kind: 'CIN', raw, original, isValid: false, errors };
  }

  // ── All segments valid — build structured result ──────────────────────────
  const year = parseInt(yearStr, 10);

  return {
    kind: 'CIN',
    raw,
    original,
    isValid: true,
    listingStatus: listingChar === 'L' ? 'Listed' : 'Unlisted',
    listingChar: listingChar as 'L' | 'U',
    nic: getNICDescription(nicCode),
    state: {
      code: stateCode,
      name: stateRecord!.name,
      roc: stateRecord!.roc,
    },
    incorporationYear: year,
    companyClass: {
      code: classCode,
      name: classRecord!.name,
      description: classRecord!.description,
    },
    registrationNumber: regNumber,
    segments: {
      listing: listingChar,
      nic: nicCode,
      state: stateCode,
      year: yearStr,
      classification: classCode,
      regNum: regNumber,
    },
  };
}

/**
 * Quick syntactic check — does this string look like it could be a CIN?
 * Used by the classifier before calling parseCIN.
 */
export function looksLikeCIN(token: string): boolean {
  const upper = token.trim().toUpperCase();
  // Must be exactly 21 chars and match overall structure
  return upper.length === CIN_LENGTH && CIN_REGEX.test(upper);
}

/**
 * Is this string the right length and starts with L/U?
 * Broader check for when the token is 21 chars but may have invalid segments.
 */
export function mightBeCIN(token: string): boolean {
  const upper = token.trim().toUpperCase();
  return upper.length === CIN_LENGTH && /^[LU]/.test(upper);
}
