import { useRef, useEffect, useState } from 'react';
import { useIdentifierAnalyzer } from './hooks/useIdentifierAnalyzer';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { HeroSection } from './components/Hero/HeroSection';
import { InputConsole } from './components/Console/InputConsole';
import { OutputNotebook } from './components/Output/OutputNotebook';
import { ToastNotification } from './components/UI/ToastNotification';
import { useToast } from './hooks/useToast';
import { QUICK_PRESETS, BATCH_SAMPLES } from './data/sampleData';

const HEADER_HEIGHT = 64; // px — matches the h-16 fixed header
const BOTTOM_MARGIN = 16; // px — breathing room from viewport bottom

/**
 * Computes the CSS `top` value for the sticky left pane so that:
 *   1. Both panes scroll freely together from the start.
 *   2. The left pane sticks only once its bottom edge aligns with the
 *      bottom of the viewport (i.e. it has fully scrolled into view).
 *   3. Falls back to headerHeight when the pane is taller than the viewport.
 *
 * Formula: top = max(headerHeight, viewportHeight − paneHeight − bottomMargin)
 *
 * When viewportHeight > paneHeight + margin, the top value is > headerHeight,
 * which means the pane scrolls with the page normally and only sticks once
 * it would otherwise scroll off the bottom. When the pane is very tall the
 * min-clamp (headerHeight) prevents it from disappearing behind the header.
 */
function useStickyBottomTop(ref: React.RefObject<HTMLDivElement | null>): number {
  const [topPx, setTopPx] = useState(HEADER_HEIGHT);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const recalc = () => {
      const paneHeight = el.getBoundingClientRect().height;
      const vp = window.innerHeight;
      setTopPx(Math.max(HEADER_HEIGHT, vp - paneHeight - BOTTOM_MARGIN));
    };

    recalc();

    const ro = new ResizeObserver(recalc);
    ro.observe(el);
    window.addEventListener('resize', recalc);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, [ref]);

  return topPx;
}

export default function App() {
  const leftPaneRef = useRef<HTMLDivElement>(null);
  const stickyTop = useStickyBottomTop(leftPaneRef);

  const {
    inputValue,
    setInputValue,
    analyzerState,
    result,
    progressPct,
    analyze,
    clearAll,
    loadSample,
  } = useIdentifierAnalyzer();

  const { toast, showToast } = useToast();

  function handleLoadPreset(identifier: string, label: string) {
    setInputValue(identifier);
    showToast(`Loaded: ${label}`);
  }

  function handleLoadBatch() {
    loadSample(BATCH_SAMPLES.map(s => s.identifier));
    showToast('Loaded sample test batch');
  }

  function handleClear() {
    clearAll();
    showToast('Cleared console editor');
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Copied: ${text}`);
    }).catch(() => {
      showToast('Failed to copy to clipboard');
    });
  }

  function handleExportJSON() {
    if (!result || result.results.length === 0) {
      showToast('No decoded data to export');
      return;
    }
    const json = JSON.stringify(result.results, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `FileSure_CIN_Decoded_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported JSON report');
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header onLoadSample={() => handleLoadPreset(QUICK_PRESETS[0].identifier, QUICK_PRESETS[0].label)} />

      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 sm:px-margin pt-16">
        <div className="flex flex-col w-full">
          {/* Ambient glow orbs */}
          <div className="relative w-full overflow-hidden pointer-events-none">
            <div className="absolute -top-32 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute top-20 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
          </div>

          <HeroSection
            presets={QUICK_PRESETS}
            onLoadPreset={handleLoadPreset}
            onLoadBatch={handleLoadBatch}
          />

          {/* Main dual-pane console */}
          <section className="w-full pb-space-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
              {/* Left: Input console — sticky after both panes have scrolled together */}
              <div
                ref={leftPaneRef}
                className="lg:col-span-5 flex flex-col gap-space-md lg:sticky"
                style={{ top: stickyTop }}
              >
                <InputConsole
                  value={inputValue}
                  onChange={setInputValue}
                  onAnalyze={analyze}
                  onClear={handleClear}
                  onLoadSample={handleLoadBatch}
                  analyzerState={analyzerState}
                  progressPct={progressPct}
                />
              </div>

              {/* Right: Output notebook */}
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <OutputNotebook
                  result={result}
                  analyzerState={analyzerState}
                  onCopy={handleCopy}
                  onExportJSON={handleExportJSON}
                />
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <ToastNotification message={toast.message} visible={toast.visible} />
    </div>
  );
}
