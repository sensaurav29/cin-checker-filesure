/**
 * cinParser.test.ts — Vitest unit tests for CIN parsing and validation.
 */

import { describe, it, expect } from 'vitest';
import { parseCIN, looksLikeCIN, mightBeCIN } from '../utils/cinParser';

// ── Valid CINs ────────────────────────────────────────────────────────────────
describe('parseCIN() — valid inputs', () => {
  it('parses Reliance Industries CIN correctly', () => {
    const result = parseCIN('L17110MH1973PLC019786');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.kind).toBe('CIN');
    expect(result.listingStatus).toBe('Listed');
    expect(result.listingChar).toBe('L');
    expect(result.nic.code).toBe('17110');
    expect(result.nic.division).toBe('17');
    expect(result.state.code).toBe('MH');
    expect(result.state.name).toBe('Maharashtra');
    expect(result.incorporationYear).toBe(1973);
    expect(result.companyClass.code).toBe('PLC');
    expect(result.companyClass.name).toBe('Public Limited Company');
    expect(result.registrationNumber).toBe('019786');
  });

  it('parses an Unlisted Private company CIN correctly', () => {
    const result = parseCIN('U72900KA2020PTC134567');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.listingStatus).toBe('Unlisted');
    expect(result.listingChar).toBe('U');
    expect(result.nic.code).toBe('72900');
    expect(result.state.code).toBe('KA');
    expect(result.state.name).toBe('Karnataka');
    expect(result.incorporationYear).toBe(2020);
    expect(result.companyClass.code).toBe('PTC');
  });

  it('parses a GOI (Government of India) CIN correctly', () => {
    const result = parseCIN('L99999DL2005GOI012345');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.companyClass.code).toBe('GOI');
    expect(result.state.code).toBe('DL');
  });

  it('accepts lowercase input and normalises to uppercase', () => {
    const result = parseCIN('l17110mh1973plc019786');
    expect(result.isValid).toBe(true);
    if (!result.isValid) return;
    expect(result.raw).toBe('L17110MH1973PLC019786');
  });

  it('preserves original input string', () => {
    const original = 'l17110mh1973plc019786';
    const result = parseCIN(original);
    expect(result.original).toBe(original);
  });

  it('trims surrounding whitespace', () => {
    const result = parseCIN('  L17110MH1973PLC019786  ');
    expect(result.isValid).toBe(true);
  });

  it('builds correct segment object', () => {
    const result = parseCIN('L17110MH1973PLC019786');
    if (!result.isValid) return;
    expect(result.segments).toEqual({
      listing: 'L',
      nic: '17110',
      state: 'MH',
      year: '1973',
      classification: 'PLC',
      regNum: '019786',
    });
  });

  it('recognises all valid company codes', () => {
    const codes = ['PLC', 'PTC', 'OPC', 'NPL', 'FTC', 'FLC', 'GOI', 'SGC', 'GAP', 'GAT', 'ULL', 'ULT'];
    for (const code of codes) {
      const cin = `U72900KA2020${code}012345`;
      const result = parseCIN(cin);
      expect(result.isValid).toBe(true);
    }
  });
});

// ── Invalid CINs ──────────────────────────────────────────────────────────────
describe('parseCIN() — invalid inputs', () => {
  it('rejects invalid listing prefix', () => {
    const result = parseCIN('X17110MH1973PLC019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes("'X'") && e.includes('position 1'))).toBe(true);
  });

  it('rejects too-short CIN (length error)', () => {
    const result = parseCIN('L1711MH1973PLC019786'); // 20 chars
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes('20') && e.includes('21'))).toBe(true);
  });

  it('rejects too-long CIN', () => {
    const result = parseCIN('L17110MH1973PLC019786X'); // 22 chars
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes('22') && e.includes('21'))).toBe(true);
  });

  it('rejects unrecognised state code', () => {
    const result = parseCIN('L17110ZZ1973PLC019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes("'ZZ'") && e.toLowerCase().includes('state'))).toBe(true);
  });

  it('rejects year too far in the past', () => {
    const result = parseCIN('L17110MH1700PLC019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes('1700'))).toBe(true);
  });

  it('rejects future year', () => {
    const futureYear = (new Date().getFullYear() + 5).toString();
    const result = parseCIN(`L17110MH${futureYear}PLC019786`);
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes(futureYear))).toBe(true);
  });

  it('rejects unknown company classification', () => {
    const result = parseCIN('L17110MH1973XYZ019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.includes("'XYZ'"))).toBe(true);
  });

  it('rejects non-numeric NIC code', () => {
    const result = parseCIN('L1711AMH1973PLC019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.toLowerCase().includes('nic'))).toBe(true);
  });

  it('rejects non-numeric registration number', () => {
    const result = parseCIN('L17110MH1973PLC01978A');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.some(e => e.toLowerCase().includes('registration'))).toBe(true);
  });

  it('reports multiple errors simultaneously', () => {
    // Bad listing + bad state + bad class
    const result = parseCIN('X17110ZZ1973XYZ019786');
    expect(result.isValid).toBe(false);
    if (result.isValid) return;
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
  });

  it('rejects empty string', () => {
    const result = parseCIN('');
    expect(result.isValid).toBe(false);
  });
});

// ── Helper functions ──────────────────────────────────────────────────────────
describe('looksLikeCIN()', () => {
  it('returns true for a structurally valid CIN', () => {
    expect(looksLikeCIN('L17110MH1973PLC019786')).toBe(true);
  });

  it('returns false for an LLPIN', () => {
    expect(looksLikeCIN('AAA-1234')).toBe(false);
  });

  it('returns false for wrong length', () => {
    expect(looksLikeCIN('L17110MH1973PLC01978')).toBe(false);
  });
});

describe('mightBeCIN()', () => {
  it('returns true for 21-char string starting with L', () => {
    expect(mightBeCIN('L17110MH1973PLC019786')).toBe(true);
  });

  it('returns true for 21-char string starting with U', () => {
    expect(mightBeCIN('U72900KA2020PTC134567')).toBe(true);
  });

  it('returns false for LLPIN', () => {
    expect(mightBeCIN('AAA-1234')).toBe(false);
  });
});
