import { useState, useCallback } from 'react';
import { AnalysisResult } from '../../types/identifier';
import { AnalyzerState } from '../../hooks/useIdentifierAnalyzer';
import { CINResultCard } from './CINResultCard';
import { LLPINResultCard } from './LLPINResultCard';
import { ErrorResultCard } from './ErrorResultCard';
import { EmptyState } from './EmptyState';

interface Props {
  result: AnalysisResult | null;
  analyzerState: AnalyzerState;
  onCopy: (text: string) => void;
  onExportJSON: () => void;
}

export function OutputNotebook({ result, analyzerState, onCopy, onExportJSON }: Props) {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});

  const toggleCell = useCallback((idx: number) => {
    setCollapsed(prev => ({ ...prev, [idx]: !prev[idx] }));
  }, []);

  const collapseAll = useCallback(() => {
    if (!result) return;
    const all: Record<number, boolean> = {};
    result.results.forEach((_, i) => { all[i] = true; });
    setCollapsed(all);
  }, [result]);

  const expandAll = useCallback(() => {
    setCollapsed({});
  }, []);

  const totalCount = result?.results.length ?? 0;
  const badgeText = totalCount === 0
    ? 'No Results'
    : `${totalCount} Cell${totalCount !== 1 ? 's' : ''} Processed`;

  return (
    <>
      {/* Notebook toolbar */}
      <div className="flex items-center justify-between p-space-sm rounded-xl bg-surface-container-lowest shadow-card-xs">
        <div className="flex items-center gap-2">
          <span className="font-headline text-headline-sm text-on-surface">Interactive Output Notebook</span>
          <span className="px-2 py-0.5 rounded-full bg-primary-fixed font-mono text-code-sm text-primary font-semibold">
            {badgeText}
          </span>
          {result && (
            <span className="hidden sm:flex items-center gap-2 font-body text-body-sm text-on-surface-variant">
              <span className="text-green-600 font-semibold">{result.validCount}✓</span>
              {result.invalidCount > 0 && (
                <span className="text-error font-semibold">{result.invalidCount}✗</span>
              )}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={collapseAll}
            title="Collapse All"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">unfold_less</span>
          </button>
          <button
            type="button"
            onClick={expandAll}
            title="Expand All"
            className="p-1.5 rounded-lg text-outline hover:text-on-surface hover:bg-surface-container transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">unfold_more</span>
          </button>
          <button
            type="button"
            onClick={onExportJSON}
            className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body text-body-sm font-medium shadow-[inset_-1px_-1px_3px_rgba(255,255,255,0.8),1px_1px_4px_rgba(148,163,184,0.18)] hover:bg-surface-container-high transition-all flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">file_download</span>
            <span>Export JSON</span>
          </button>
        </div>
      </div>

      {/* Summary strip for large batches */}
      {result && result.results.length > 5 && (
        <div className="flex flex-wrap gap-2 px-1">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low font-body text-body-sm">
            <span className="font-mono text-code-sm text-primary">{result.cinCount}</span>
            <span className="text-on-surface-variant">CINs</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low font-body text-body-sm">
            <span className="font-mono text-code-sm text-secondary">{result.llpinCount}</span>
            <span className="text-on-surface-variant">LLPINs</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-50 font-body text-body-sm">
            <span className="font-mono text-code-sm text-green-700">{result.validCount}</span>
            <span className="text-green-600">Valid</span>
          </div>
          {result.invalidCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-error-container font-body text-body-sm">
              <span className="font-mono text-code-sm text-error">{result.invalidCount}</span>
              <span className="text-on-error-container">Invalid</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low font-mono text-code-sm text-outline">
            {result.durationMs}ms
          </div>
        </div>
      )}

      {/* Output cells */}
      <div className="flex flex-col gap-space-md" id="output-stream">
        {!result || result.results.length === 0 ? (
          analyzerState === 'idle' ? <EmptyState /> : null
        ) : (
          result.results.map((r, i) => {
            const isCollapsed = collapsed[i] ?? false;
            const cellNum = i + 1;

            return (
              <div key={`${r.original}-${i}`} className="cell-enter">
                {r.isValid ? (
                  r.kind === 'CIN' ? (
                    <CINResultCard
                      result={r}
                      cellNum={cellNum}
                      collapsed={isCollapsed}
                      onToggle={() => toggleCell(i)}
                      onCopy={onCopy}
                    />
                  ) : (
                    <LLPINResultCard
                      result={r}
                      cellNum={cellNum}
                      collapsed={isCollapsed}
                      onToggle={() => toggleCell(i)}
                      onCopy={onCopy}
                    />
                  )
                ) : (
                  <ErrorResultCard
                    result={r}
                    cellNum={cellNum}
                    collapsed={isCollapsed}
                    onToggle={() => toggleCell(i)}
                    onCopy={onCopy}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
}
