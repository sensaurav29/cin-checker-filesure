/**
 * useIdentifierAnalyzer.ts
 *
 * Custom React hook that orchestrates tokenization, classification, and
 * validation of user-entered identifier strings. Handles large batches
 * efficiently using synchronous processing (all logic is O(n) over input
 * length with no I/O, so 500 items runs in <5ms on modern hardware).
 */

import { useState, useCallback, useRef } from 'react';
import { AnalysisResult, ValidationResult } from '../types/identifier';
import { tokenize } from '../utils/tokenizer';
import { processTokens } from '../utils/identifierClassifier';

export type AnalyzerState = 'idle' | 'processing' | 'complete';

interface UseIdentifierAnalyzerReturn {
  inputValue: string;
  setInputValue: (value: string) => void;
  analyzerState: AnalyzerState;
  result: AnalysisResult | null;
  progressPct: number;
  analyze: () => void;
  clearAll: () => void;
  loadSample: (identifiers: string[]) => void;
}

function buildSummary(results: ValidationResult[], durationMs: number): AnalysisResult {
  let validCount = 0;
  let invalidCount = 0;
  let cinCount = 0;
  let llpinCount = 0;

  for (const r of results) {
    if (r.isValid) {
      validCount++;
      if (r.kind === 'CIN') cinCount++;
      else if (r.kind === 'LLPIN') llpinCount++;
    } else {
      invalidCount++;
    }
  }

  return { results, validCount, invalidCount, cinCount, llpinCount, durationMs };
}

export function useIdentifierAnalyzer(): UseIdentifierAnalyzerReturn {
  const [inputValue, setInputValue]       = useState('');
  const [analyzerState, setAnalyzerState] = useState<AnalyzerState>('idle');
  const [result, setResult]               = useState<AnalysisResult | null>(null);
  const [progressPct, setProgressPct]     = useState(0);
  const rafRef = useRef<number | null>(null);

  const analyze = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    setAnalyzerState('processing');
    setProgressPct(20);

    // Use rAF to let the browser paint the loading state before heavy work
    rafRef.current = requestAnimationFrame(() => {
      setProgressPct(60);

      rafRef.current = requestAnimationFrame(() => {
        const t0 = performance.now();
        const tokens  = tokenize(inputValue);
        const results = processTokens(tokens);
        const duration = +(performance.now() - t0).toFixed(2);

        setResult(buildSummary(results, duration));
        setProgressPct(100);

        rafRef.current = requestAnimationFrame(() => {
          setAnalyzerState('complete');
          setProgressPct(0);
          rafRef.current = null;
        });
      });
    });
  }, [inputValue]);

  const clearAll = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    setInputValue('');
    setResult(null);
    setAnalyzerState('idle');
    setProgressPct(0);
    rafRef.current = null;
  }, []);

  const loadSample = useCallback((identifiers: string[]) => {
    setInputValue(identifiers.join('\n'));
  }, []);

  return {
    inputValue,
    setInputValue,
    analyzerState,
    result,
    progressPct,
    analyze,
    clearAll,
    loadSample,
  };
}
