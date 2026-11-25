/**
 * llpinParser.test.ts — Vitest unit tests for LLPIN parsing and validation.
 */

import { describe, it, expect } from 'vitest';
import { parseLLPIN, looksLikeLLPIN, mightBeLLPIN } from '../utils/llpinParser';

// ── Valid LLPINs ──────────────────────────────────────────────────────────────
describe('parseLLPIN() — valid inputs', () => {
  it('parses standard LLPIN with hyphen', () => {
    const result = parseLLPIN('AAA-1234');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.kind).toBe('LLPIN');
    expect(result.series).toBe('AAA');
    expect(result.sequence).toBe('1234');
    expect(result.raw).toBe('AAA-1234');
    expect(result.governingAct).toBe('Limited Liability Partnership Act, 2008');
  });

  it('parses LLPIN without hyphen and normalises to include hyphen', () => {
    const result = parseLLPIN('AAA1234');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.raw).toBe('AAA-1234');
    expect(result.series).toBe('AAA');
    expect(result.sequence).toBe('1234');
  });

  it('accepts lowercase LLPIN and uppercases it', () => {
    const result = parseLLPIN('aaa-1234');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.series).toBe('AAA');
    expect(result.raw).toBe('AAA-1234');
  });

  it('preserves the original input string', () => {
    const original = 'aaa-1234';
    const result = parseLLPIN(original);
    expect(result.original).toBe(original);
  });

  it('trims surrounding whitespace', () => {
    const result = parseLLPIN('  AAB-5678  ');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.series).toBe('AAB');
    expect(result.sequence).toBe('5678');
  });

  it('parses a later alphabetical series correctly', () => {
    const result = parseLLPIN('ZZZ-9999');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.series).toBe('ZZZ');
    expect(result.sequence).toBe('9999');
  });

  it('reports correct entity type', () => {
    const result = parseLLPIN('AAA-1234');
    if (!result.isValid) return;
    expect(result.entityType).toBe('Limited Liability Partnership (LLP)');
  });
});

// ── Invalid LLPINs ────────────────────────────────────────────────────────────
describe('parseLLPIN() — invalid inputs', () => {
  it('rejects too-short input', () => {
    const result = parseLLPIN('AA-12');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('rejects too-long input', () => {
    const result = parseLLPIN('AAAA-12345');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.toLowerCase().includes('long') || e.includes('characters'))).toBe(true);
  });

  it('rejects numeric series prefix', () => {
    const result = parseLLPIN('123-4567');
    expect(result.isValid).toBe(false);
  });

  it('rejects alpha-only (no digits)', () => {
    const result = parseLLPIN('AAABBB');
    expect(result.isValid).toBe(false);
  });

  it('rejects empty string', () => {
    const result = parseLLPIN('');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('rejects a 21-char CIN-like string', () => {
    const result = parseLLPIN('L17110MH1973PLC019786');
    expect(result.isValid).toBe(false);
  });

  it('provides specific error messages for malformed LLPIN', () => {
    const result = parseLLPIN('1AA-5678');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThan(0);
  });
});

// ── Helper functions ──────────────────────────────────────────────────────────
describe('looksLikeLLPIN()', () => {
  it('returns true for valid LLPIN with hyphen', () => {
    expect(looksLikeLLPIN('AAA-1234')).toBe(true);
  });

  it('returns true for valid LLPIN without hyphen', () => {
    expect(looksLikeLLPIN('AAA1234')).toBe(true);
  });

  it('returns false for CIN', () => {
    expect(looksLikeLLPIN('L17110MH1973PLC019786')).toBe(false);
  });

  it('returns false for random string', () => {
    expect(looksLikeLLPIN('INVALID')).toBe(false);
  });
});

describe('mightBeLLPIN()', () => {
  it('returns true for 7-char alpha-start string', () => {
    expect(mightBeLLPIN('AAA1234')).toBe(true);
  });

  it('returns false for CIN', () => {
    expect(mightBeLLPIN('L17110MH1973PLC019786')).toBe(false);
  });
});
