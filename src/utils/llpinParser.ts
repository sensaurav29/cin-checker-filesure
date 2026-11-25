/**
 * llpinParser.ts
 *
 * Validates and parses a Limited Liability Partnership Identification Number (LLPIN).
 *
 * LLPIN Format (7 characters + optional hyphen = 8 chars with separator):
 *   [1-3]  Alphabetical series  — 3 uppercase letters (sequential, e.g. AAA, AAB…)
 *   [-]    Hyphen separator     — optional in input, normalised to present in output
 *   [4-7]  Numeric sequence     — 4 digits
 *
 * Example: AAA-1234, AAB-5678
 *
 * Source: MCA India — LLP Act 2008, MCA portal LLPIN assignment scheme.
 * Key distinction: LLPIN encodes NO state, year, NIC code, or listing status.
 *
 * This is SYNTACTIC validation only — not MCA registry verification.
 */

import { ParsedLLPIN, ValidationError } from '../types/identifier';

/** Accepts: "AAA1234", "AAA-1234", "aaa-1234" */
const LLPIN_REGEX = /^([A-Za-z]{3})-?(\d{4})$/;

/**
 * Parse and validate an LLPIN string.
 * @param original  Raw token as entered by the user.
 * @returns         ParsedLLPIN on success, ValidationError on failure.
 */
export function parseLLPIN(original: string): ParsedLLPIN | ValidationError {
  const trimmed = original.trim();
  const upper   = trimmed.toUpperCase();
  const errors: string[] = [];

  const match = upper.match(LLPIN_REGEX);

  if (!match) {
    // Try to give specific reasons
    const withoutHyphen = upper.replace(/-/g, '');

    if (upper.length < 7) {
      errors.push(
        `Too short: received '${trimmed}' (${trimmed.length} characters). ` +
        `An LLPIN must be 7 characters: 3 alphabetic letters followed by 4 digits (e.g. AAA-1234).`
      );
    } else if (upper.length > 8) {
      errors.push(
        `Too long: received '${trimmed}' (${trimmed.length} characters). ` +
        `An LLPIN must be 7 characters: 3 alphabetic letters followed by 4 digits (e.g. AAA-1234).`
      );
    } else {
      // Right length-ish — check parts individually
      if (!/^[A-Z]{3}/.test(withoutHyphen)) {
        errors.push(
          `Invalid series prefix: the first 3 characters must be uppercase alphabetic letters (e.g. 'AAA'). ` +
          `Received '${upper.substring(0, 3)}'.`
        );
      }
      if (!/\d{4}$/.test(withoutHyphen)) {
        errors.push(
          `Invalid numeric suffix: the last 4 characters must be digits (e.g. '1234'). ` +
          `Received '${upper.slice(-4)}'.`
        );
      }
      if (errors.length === 0) {
        errors.push(
          `'${trimmed}' does not match the LLPIN format [3 letters]-[4 digits] (e.g. AAA-1234).`
        );
      }
    }

    return { kind: 'LLPIN', raw: upper, original: trimmed, isValid: false, errors };
  }

  const series   = match[1];  // e.g. "AAA"
  const sequence = match[2];  // e.g. "1234"
  const normalised = `${series}-${sequence}`;

  return {
    kind: 'LLPIN',
    raw: normalised,
    original: trimmed,
    isValid: true,
    series,
    sequence,
    governingAct: 'Limited Liability Partnership Act, 2008',
    entityType: 'Limited Liability Partnership (LLP)',
  };
}

/**
 * Does this token look like an LLPIN?
 * Used by the classifier to route tokens.
 */
export function looksLikeLLPIN(token: string): boolean {
  return LLPIN_REGEX.test(token.trim());
}

/**
 * Broader check: could this token be an attempted LLPIN?
 * (Correct length, non-CIN-length, has alpha start)
 */
export function mightBeLLPIN(token: string): boolean {
  const upper = token.trim().toUpperCase().replace(/-/g, '');
  // 7 chars without hyphen, starts with alpha
  return upper.length === 7 && /^[A-Z]{3}/.test(upper);
}
