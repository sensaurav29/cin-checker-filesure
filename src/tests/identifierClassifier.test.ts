/**
 * identifierClassifier.test.ts
 *
 * Integration-level tests for the full classify → parse pipeline.
 * Tests multi-identifier scenarios, edge cases, and large batches.
 */

import { describe, it, expect } from 'vitest';
import { classifyAndParse, processTokens } from '../utils/identifierClassifier';
import { tokenize } from '../utils/tokenizer';

// ── Single-identifier classification ─────────────────────────────────────────
describe('classifyAndParse() — routing', () => {
  it('routes a valid CIN to CIN parser', () => {
    const result = classifyAndParse('L17110MH1973PLC019786');
    expect(result.kind).toBe('CIN');
    expect(result.isValid).toBe(true);
  });

  it('routes a valid LLPIN to LLPIN parser', () => {
    const result = classifyAndParse('AAA-1234');
    expect(result.kind).toBe('LLPIN');
    expect(result.isValid).toBe(true);
  });

  it('routes LLPIN without hyphen to LLPIN parser', () => {
    const result = classifyAndParse('AAA1234');
    expect(result.kind).toBe('LLPIN');
    expect(result.isValid).toBe(true);
  });

  it('classifies completely unknown short string', () => {
    const result = classifyAndParse('HELLO');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('classifies a CIN with wrong length starting with L', () => {
    const result = classifyAndParse('L17110MH1973PLC01978'); // 20 chars
    expect(result.kind).toBe('CIN');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes('20') || e.includes('21'))).toBe(true);
  });
});

// ── Integration: tokenize → processTokens ────────────────────────────────────
describe('processTokens() — batch integration', () => {
  it('processes multiple newline-separated identifiers', () => {
    const input = 'L17110MH1973PLC019786\nAAA-1234\nINVALID';
    const tokens = tokenize(input);
    const results = processTokens(tokens);
    expect(results).toHaveLength(3);
    expect(results[0].isValid).toBe(true);
    expect(results[0].kind).toBe('CIN');
    expect(results[1].isValid).toBe(true);
    expect(results[1].kind).toBe('LLPIN');
    expect(results[2].isValid).toBe(false);
  });

  it('processes comma-separated identifiers', () => {
    const tokens = tokenize('L17110MH1973PLC019786,AAA-1234');
    const results = processTokens(tokens);
    expect(results).toHaveLength(2);
    expect(results[0].kind).toBe('CIN');
    expect(results[1].kind).toBe('LLPIN');
  });

  it('handles duplicate identifiers — both are processed', () => {
    const tokens = tokenize('AAA-1234\nAAA-1234\nAAA-1234');
    const results = processTokens(tokens);
    expect(results).toHaveLength(3);
    expect(results.every(r => r.isValid)).toBe(true);
  });

  it('handles mixed valid and invalid identifiers', () => {
    const input = [
      'L17110MH1973PLC019786',  // valid CIN
      'AAA-1234',               // valid LLPIN
      'BADINPUT',               // invalid
      'U72900KA2020PTC999999',  // valid CIN
    ].join('\n');
    const tokens = tokenize(input);
    const results = processTokens(tokens);
    expect(results).toHaveLength(4);
    const valid = results.filter(r => r.isValid);
    const invalid = results.filter(r => !r.isValid);
    expect(valid).toHaveLength(3);
    expect(invalid).toHaveLength(1);
  });

  it('processes empty input → empty results', () => {
    const tokens = tokenize('');
    const results = processTokens(tokens);
    expect(results).toHaveLength(0);
  });

  it('handles whitespace-only input', () => {
    const tokens = tokenize('   \n   \n   ');
    const results = processTokens(tokens);
    expect(results).toHaveLength(0);
  });

  it('processes multiple identifiers on one line (space-separated)', () => {
    const tokens = tokenize('L17110MH1973PLC019786 AAA-1234');
    const results = processTokens(tokens);
    expect(results).toHaveLength(2);
  });

  it('handles 500 identifiers without error', () => {
    const identifiers = Array.from({ length: 500 }, (_, i) => {
      // Alternate between valid CIN and valid LLPIN
      if (i % 2 === 0) return `L17110MH1973PLC${String(i).padStart(6, '0')}`;
      const letters = String.fromCharCode(
        65 + Math.floor(i / 676) % 26,
        65 + Math.floor(i / 26) % 26,
        65 + i % 26
      );
      return `${letters}-${String(i % 10000).padStart(4, '0')}`;
    });

    const input = identifiers.join('\n');
    const t0 = performance.now();
    const tokens = tokenize(input);
    const results = processTokens(tokens);
    const elapsed = performance.now() - t0;

    expect(results).toHaveLength(500);
    expect(elapsed).toBeLessThan(500); // must complete in under 500ms
  });

  it('handles concatenated identifiers that cannot be unambiguously split — reports error', () => {
    // Two CINs without separator — 42 chars, should not silently parse as one
    const concatenated = 'L17110MH1973PLC019786U72900KA2020PTC134567';
    const result = classifyAndParse(concatenated);
    // 42 chars — not 21, not LLPIN → should be an error, not silently split
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
