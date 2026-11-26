import { useRef, useEffect } from 'react';
import { AnalyzerState } from '../../hooks/useIdentifierAnalyzer';
import { BATCH_SAMPLES } from '../../data/sampleData';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  onLoadSample: () => void;
  analyzerState: AnalyzerState;
  progressPct: number;
}

export function InputConsole({
  value,
  onChange,
  onAnalyze,
  onClear,
  onLoadSample,
  analyzerState,
  progressPct,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isProcessing = analyzerState === 'processing';

  // Keyboard shortcut: Shift+Enter or Ctrl+Enter
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    const handler = (e: KeyboardEvent) => {
      if ((e.shiftKey || e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        onAnalyze();
      }
    };
    el.addEventListener('keydown', handler);
    return () => el.removeEventListener('keydown', handler);
  }, [onAnalyze]);

  const lines = value ? value.split('\n') : [];
  const lineCount = Math.max(lines.length, 7);

  return (
    <>
      {/* Input panel */}
      <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card flex flex-col gap-space-sm relative">
        {/* Cell header */}
        <div className="flex items-center justify-between pb-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-code-md text-primary font-bold px-2 py-0.5 rounded bg-primary-fixed">
              Insert List of CINs here :
            </span>
            <span className="font-body text-label-md text-on-surface-variant uppercase tracking-wider">
              MCA Query Stream
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${isProcessing ? 'bg-primary animate-pulse' : 'bg-secondary-container animate-pulse'}`} />
            <span className="font-mono text-code-sm text-outline">
              {isProcessing ? 'Processing...' : 'Engine Ready'}
            </span>
          </div>
        </div>

        {/* Sculpted inset textarea with line numbers */}
        <div className="relative rounded-xl bg-surface-container-low shadow-inset-well flex overflow-hidden">
          {/* Line numbers */}
          <div
            aria-hidden="true"
            className="select-none py-2 px-2 text-right font-mono text-code-md text-outline opacity-50 flex flex-col leading-6 min-w-[2.5rem] border-r border-outline-variant/30"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <span key={i + 1} className="leading-6">{i + 1}</span>
            ))}
          </div>

          {/* Editor */}
          <textarea
            ref={textareaRef}
            id="cin-input"
            value={value}
            onChange={e => onChange(e.target.value)}
            rows={lineCount}
            spellCheck={false}
            autoCapitalize="characters"
            placeholder={'Enter CIN or LLPIN strings here...\ne.g. L17110MH1973PLC019786\ne.g. AAA-1234'}
            className="w-full min-h-[11rem] bg-transparent font-mono text-code-md text-on-surface focus:outline-none resize-none leading-6 tracking-wide placeholder:text-outline/40 p-2"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          />
        </div>

        {/* Bottom toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-space-xs pt-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onLoadSample}
              className="btn-secondary"
            >
              <span className="material-symbols-outlined text-[16px] text-primary">playlist_add</span>
              <span>Load Sample List</span>
            </button>
            <button
              type="button"
              onClick={onClear}
              className="btn-secondary"
            >
              <span className="material-symbols-outlined text-[16px] text-error">backspace</span>
              <span>Clear</span>
            </button>
          </div>

          {/* Primary analyze button */}
          <button
            type="button"
            onClick={onAnalyze}
            disabled={isProcessing}
            className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <span className="material-symbols-outlined text-[18px] animate-spin">sync</span>
            ) : (
              <span className="material-symbols-outlined text-[18px]">play_arrow</span>
            )}
            <span>{isProcessing ? 'Analyzing...' : 'Analyze Identifiers'}</span>
          </button>
        </div>

        {/* Telemetry progress bar */}
        {isProcessing && (
          <div className="mt-2 p-2.5 rounded-xl bg-surface-container flex flex-col gap-1.5 shadow-inset-sm">
            <div className="flex items-center justify-between font-mono text-code-sm text-primary font-semibold">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] animate-spin">sync</span>
                <span>Parsing identifier registry structure...</span>
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* CIN Anatomy Reference Card */}
      <div id="cin-anatomy" className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card-sm flex flex-col gap-space-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-headline-sm text-on-surface">CIN Anatomy Standard</h3>
          <span className="font-mono text-code-sm text-primary font-semibold">21 Characters</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-on-surface-variant font-body text-body-sm">
          {CIN_ANATOMY_ITEMS.map(item => (
            <div key={item.pos} className="p-2 rounded-lg bg-surface-container-low flex flex-col">
              <span className={`font-mono text-code-sm font-semibold ${item.color}`}>{item.pos}</span>
              <span>{item.desc}</span>
            </div>
          ))}
        </div>
        <div id="llpin-guide" className="p-2.5 rounded-xl bg-surface-container flex items-center justify-between text-on-surface">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-tertiary">info</span>
            <span className="font-body text-label-md">LLPIN Scheme:</span>
          </div>
          <span className="font-mono text-code-sm text-outline">3 Letters + 4 Digits (e.g. AAA-1234)</span>
        </div>
      </div>

      {/* Test suite vector card */}
      <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card-sm flex flex-col gap-space-xs">
        <div className="flex items-center justify-between">
          <span className="font-body text-label-md text-on-surface font-bold uppercase tracking-wider">Test Suite Vector</span>
          <button
            type="button"
            onClick={onLoadSample}
            className="font-body text-label-md text-primary font-semibold hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Insert All</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
        <div className="p-2.5 rounded-xl bg-surface-container-low font-mono text-code-sm text-on-surface-variant flex flex-col gap-1 shadow-inset-sm">
          {BATCH_SAMPLES.map(s => (
            <div key={s.identifier} className="flex items-center justify-between gap-2">
              <span className={s.note === 'error' ? 'text-error' : ''}>{s.identifier}</span>
              <span className={`font-body text-label-md shrink-0 ${s.note === 'error' ? 'text-error' :
                  s.note === 'llpin' ? 'text-tertiary-container' :
                    s.note === 'cin-goi' ? 'text-primary' :
                      'text-tertiary'
                }`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const CIN_ANATOMY_ITEMS = [
  { pos: 'Pos 1 (1 char)', desc: 'Listing Status (L = Listed, U = Unlisted)', color: 'text-primary' },
  { pos: 'Pos 2–6 (5 digits)', desc: 'NIC Code (Industry Classification)', color: 'text-tertiary-container' },
  { pos: 'Pos 7–8 (2 chars)', desc: 'State / UT Code (e.g., MH, DL, KA)', color: 'text-secondary' },
  { pos: 'Pos 9–12 (4 digits)', desc: 'Incorporation Year (1800–present)', color: 'text-primary' },
  { pos: 'Pos 13–15 (3 chars)', desc: 'Company Type (PLC, PTC, OPC, GOI…)', color: 'text-on-primary-fixed-variant' },
  { pos: 'Pos 16–21 (6 digits)', desc: 'Sequential ROC Registry Number', color: 'text-on-surface' },
];
