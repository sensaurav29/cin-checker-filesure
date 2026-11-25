interface Props {
  onLoadSample: () => void;
}

export function Header({ onLoadSample }: Props) {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-header">
      <div className="h-16 max-w-screen-2xl mx-auto px-4 sm:px-margin flex items-center justify-between gap-space-md">
        {/* Logo + status */}
        <div className="flex items-center gap-space-md">
          <a className="flex items-center gap-space-xs" href="#">
            <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shadow-btn-primary">
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-headline text-headline-sm text-on-surface tracking-tight">FileSure</span>
              <span className="font-mono text-code-sm text-outline">by CorpCheck</span>
            </div>
          </a>
          <div className="hidden xl:flex items-center gap-1.5 px-space-xs py-0.5 rounded-full bg-surface-container-high">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-body text-label-md text-on-surface-variant uppercase tracking-wider">MCA India Identifier Parser</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="hidden lg:flex items-center gap-space-xs">
          <span className="px-space-sm py-1.5 bg-surface-container-high text-on-surface font-semibold rounded-lg text-body-sm cursor-default">
            Interactive Decoder
          </span>
          <a href="#cin-anatomy" className="px-space-sm py-1.5 rounded-lg font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all">
            CIN Format
          </a>
          <a href="#llpin-guide" className="px-space-sm py-1.5 rounded-lg font-body text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all">
            LLPIN Guide
          </a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-space-sm">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-tertiary font-body text-label-md border-0">
            <span className="w-2 h-2 rounded-full bg-tertiary-container" />
            <span>MCA 21 Compliant</span>
          </div>
          <button
            type="button"
            onClick={onLoadSample}
            className="flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-body text-body-sm shadow-btn-secondary hover:bg-surface-container transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[16px] text-primary">auto_fix_high</span>
            <span className="hidden md:inline">Load Sample</span>
          </button>
        </div>
      </div>
    </header>
  );
}
