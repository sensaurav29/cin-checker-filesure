export function EmptyState() {
  return (
    <div className="p-space-xl rounded-2xl bg-surface-container-lowest shadow-card-sm text-center flex flex-col items-center justify-center gap-3">
      <span className="material-symbols-outlined text-[40px] text-outline">terminal</span>
      <h4 className="font-headline text-headline-sm text-on-surface">No Identifiers Submitted</h4>
      <p className="font-body text-body-sm text-on-surface-variant max-w-sm">
        Enter one or multiple CIN or LLPIN strings in the query stream console and press{' '}
        <strong>Analyze Identifiers</strong> (or{' '}
        <kbd className="font-mono text-code-sm bg-surface-container px-1.5 py-0.5 rounded">Shift+Enter</kbd>).
      </p>
      <div className="flex flex-col gap-1 text-left w-full max-w-xs mt-2">
        <p className="font-body text-label-md text-on-surface-variant uppercase tracking-wider mb-1">Accepted formats:</p>
        <code className="font-mono text-code-sm text-primary bg-primary-fixed px-2 py-1 rounded">L17110MH1973PLC019786</code>
        <code className="font-mono text-code-sm text-secondary bg-secondary-fixed px-2 py-1 rounded">AAA-1234</code>
      </div>
    </div>
  );
}
