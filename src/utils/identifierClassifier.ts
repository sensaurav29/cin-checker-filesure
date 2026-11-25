/**
 * identifierClassifier.ts
 *
 * Dispatches each token to the appropriate parser (CIN or LLPIN),
 * or generates a structured error for unrecognised input.
 *
 * Classification logic (order matters):
 * 1. Try LLPIN first  — matches "[A-Z]{3}-?[0-9]{4}" (7-8 chars)
 * 2. Try CIN next     — exactly 21 chars starting with L or U, full regex
 * 3. If neither, try to guess which was intended based on length/prefix and explain
 */

import { ValidationResult } from '../types/identifier';
import { parseCIN, mightBeCIN } from './cinParser';
import { parseLLPIN, looksLikeLLPIN, mightBeLLPIN } from './llpinParser';

/**
 * Classify and parse a single identifier token.
 * @param original  Raw token as the user typed it.
 */
export function classifyAndParse(original: string): ValidationResult {
  const trimmed = original.trim();
  const upper   = trimmed.toUpperCase();

  // ── LLPIN ─────────────────────────────────────────────────────────────────
  if (looksLikeLLPIN(upper) || mightBeLLPIN(upper)) {
    return parseLLPIN(original);
  }

  // ── CIN (21 chars, starts with L or U) ────────────────────────────────────
  if (upper.length === 21 || mightBeCIN(upper)) {
    return parseCIN(original);
  }

  // ── Unknown — try to give the most helpful error ──────────────────────────
  const len = upper.length;
  const errors: string[] = [];

  if (len === 0) {
    errors.push('Empty identifier. Please enter a valid CIN (21 characters) or LLPIN (e.g. AAA-1234).');
    return { kind: 'UNKNOWN', raw: upper, original: trimmed, isValid: false, errors };
  }

  // Looks like it's trying to be a CIN but wrong length
  if (/^[LU]/i.test(upper) && len !== 21) {
    errors.push(
      `Length mismatch: received ${len} character${len !== 1 ? 's' : ''} instead of the statutory ` +
      `21 characters required for a valid Indian CIN.`
    );
    errors.push(
      `CIN format: [L/U][5-digit NIC][2-char State][4-digit Year][3-char Class][6-digit RegNo]`
    );
    return { kind: 'CIN', raw: upper, original: trimmed, isValid: false, errors };
  }

  // Looks like LLPIN attempt but wrong length/format
  if (/^[A-Z]{3}/i.test(upper) && len < 12) {
    errors.push(
      `'${trimmed}' does not match LLPIN format [3 letters]-[4 digits] (e.g. AAA-1234). ` +
      `Received ${len} character${len !== 1 ? 's' : ''}.`
    );
    return { kind: 'LLPIN', raw: upper, original: trimmed, isValid: false, errors };
  }

  // Completely unknown
  errors.push(
    `'${trimmed}' (${len} characters) does not match any known Indian corporate identifier format.`
  );
  errors.push(`Valid formats:`);
  errors.push(`  • CIN  — 21 characters: e.g. L17110MH1973PLC019786`);
  errors.push(`  • LLPIN — 7–8 characters: e.g. AAA-1234`);

  return { kind: 'UNKNOWN', raw: upper, original: trimmed, isValid: false, errors };
}

/**
 * Process an array of tokens and return all results.
 * Preserves order and duplicates.
 */
export function processTokens(tokens: { value: string; index: number }[]): ValidationResult[] {
  return tokens.map(t => classifyAndParse(t.value));
}
