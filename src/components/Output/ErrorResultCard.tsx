import { ValidationError } from '../../types/identifier';

interface Props {
  result: ValidationError;
  cellNum: number;
  collapsed: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
}

export function ErrorResultCard({ result, cellNum, collapsed, onToggle, onCopy }: Props) {
  return (
    <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card flex flex-col gap-space-sm transition-all">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-2 border-surface-container">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-code-md text-error font-bold px-2 py-0.5 rounded bg-error-container shrink-0">
            [ {cellNum} ]:
          </span>
          <span className="font-mono text-code-md text-on-surface font-semibold tracking-wider truncate">
            {result.raw || result.original}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className="badge bg-error-container text-on-error-container">
            <span className="w-1.5 h-1.5 rounded-full bg-error" />
            Schema Violation
          </span>
          <button
            type="button"
            onClick={onToggle}
            className="p-1 rounded text-outline hover:text-on-surface transition-colors"
            aria-label={collapsed ? 'Expand cell' : 'Collapse cell'}
          >
            <span className="material-symbols-outlined text-[18px]">
              {collapsed ? 'expand_more' : 'expand_less'}
            </span>
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="p-space-md rounded-xl bg-error-container/40 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-error">
            <span className="material-symbols-outlined text-[24px]">gpp_maybe</span>
            <h4 className="font-headline text-headline-sm font-bold text-on-surface">
              Sorry! The identifier is invalid.
            </h4>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            Statutory format verification failed. The provided string does not conform to the{' '}
            {result.kind === 'CIN'
              ? 'MCA-21 CIN structural specification'
              : result.kind === 'LLPIN'
              ? 'LLPIN schema (LLP Act 2008)'
              : 'CIN or LLPIN format'}.
            Metadata cannot be decoded or displayed.
          </p>

          <div className="mt-2 flex flex-col gap-1.5">
            <span className="font-body text-label-md text-on-surface uppercase tracking-wider">
              Diagnostic Root Cause:
            </span>
            <ul className="flex flex-col gap-1 text-on-surface">
              {result.errors.map((err, i) => (
                <li key={i} className="flex items-start gap-2 font-mono text-code-sm">
                  <span className="text-error font-bold mt-0.5 shrink-0">›</span>
                  <span>{err}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-outline font-mono text-code-sm pt-1">
        <span>Target Identifier: {result.original}</span>
        <button
          type="button"
          onClick={() => onCopy(result.original)}
          className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]">content_copy</span>
          <span>Copy Raw</span>
        </button>
      </div>
    </div>
  );
}
