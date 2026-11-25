/**
 * tokenizer.test.ts — Vitest unit tests for the tokenizer.
 */

import { describe, it, expect } from 'vitest';
import { tokenize } from '../utils/tokenizer';

describe('tokenize()', () => {
  it('returns empty array for empty string', () => {
    expect(tokenize('')).toEqual([]);
  });

  it('returns empty array for whitespace-only string', () => {
    expect(tokenize('   \n\n  ')).toEqual([]);
  });

  it('handles single identifier', () => {
    const result = tokenize('L17110MH1973PLC019786');
    expect(result).toHaveLength(1);
    expect(result[0].value).toBe('L17110MH1973PLC019786');
  });

  it('splits on newlines', () => {
    const result = tokenize('L17110MH1973PLC019786\nAAA-1234');
    expect(result).toHaveLength(2);
    expect(result[0].value).toBe('L17110MH1973PLC019786');
    expect(result[1].value).toBe('AAA-1234');
  });

  it('splits on commas', () => {
    const result = tokenize('L17110MH1973PLC019786,AAA-1234');
    expect(result).toHaveLength(2);
  });

  it('splits on semicolons', () => {
    const result = tokenize('L17110MH1973PLC019786;AAA-1234');
    expect(result).toHaveLength(2);
  });

  it('splits on spaces within a line', () => {
    const result = tokenize('L17110MH1973PLC019786 AAA-1234');
    expect(result).toHaveLength(2);
  });

  it('trims leading and trailing whitespace from each token', () => {
    const result = tokenize('  L17110MH1973PLC019786  \n  AAA-1234  ');
    expect(result[0].value).toBe('L17110MH1973PLC019786');
    expect(result[1].value).toBe('AAA-1234');
  });

  it('skips empty lines', () => {
    const result = tokenize('L17110MH1973PLC019786\n\n\nAAA-1234');
    expect(result).toHaveLength(2);
  });

  it('handles mixed delimiters', () => {
    const result = tokenize('L17110MH1973PLC019786, AAA-1234; INVALID');
    expect(result).toHaveLength(3);
  });

  it('preserves duplicates', () => {
    const result = tokenize('AAA-1234\nAAA-1234\nAAA-1234');
    expect(result).toHaveLength(3);
    expect(result.every(t => t.value === 'AAA-1234')).toBe(true);
  });

  it('assigns sequential indices', () => {
    const result = tokenize('A\nB\nC');
    expect(result.map(t => t.index)).toEqual([0, 1, 2]);
  });

  it('handles 500 identifiers efficiently', () => {
    const batch = Array.from({ length: 500 }, (_, i) => `L17110MH1973PLC${String(i).padStart(6, '0')}`);
    const input = batch.join('\n');
    const t0 = performance.now();
    const result = tokenize(input);
    const elapsed = performance.now() - t0;
    expect(result).toHaveLength(500);
    expect(elapsed).toBeLessThan(50); // must complete in under 50ms
  });
});
