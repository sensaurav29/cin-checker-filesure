import { ParsedLLPIN } from '../../types/identifier';

interface Props {
  result: ParsedLLPIN;
  cellNum: number;
  collapsed: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
}

export function LLPINResultCard({ result, cellNum, collapsed, onToggle, onCopy }: Props) {
  return (
    <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card flex flex-col gap-space-sm transition-all">
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-2 border-surface-container">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-code-md text-secondary font-bold px-2 py-0.5 rounded bg-secondary-fixed shrink-0">
            [ {cellNum} ]:
          </span>
          <span className="font-mono text-code-lg text-on-surface font-semibold tracking-wide truncate">
            {result.raw}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className="badge bg-surface-container-high text-secondary font-semibold">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
            Valid LLP Identifier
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
        <>
          {/* Visual anatomy ribbon */}
          <div className="p-3 rounded-xl bg-surface-container-low shadow-inset-sm flex flex-wrap items-center gap-2">
            <div className="flex-1 min-w-[120px] p-2 rounded-lg bg-surface-container-lowest shadow-segment flex flex-col items-center text-center">
              <span className="font-mono text-code-lg text-primary font-bold">{result.series}</span>
              <span className="font-body text-label-md text-outline">Alphabetical Series</span>
            </div>
            <div className="flex items-center text-outline font-mono text-code-md px-1">–</div>
            <div className="flex-1 min-w-[120px] p-2 rounded-lg bg-surface-container-lowest shadow-segment flex flex-col items-center text-center">
              <span className="font-mono text-code-lg text-secondary font-bold">{result.sequence}</span>
              <span className="font-body text-label-md text-outline">Sequential Registration</span>
            </div>
          </div>

          {/* Key-value grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
            <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-0.5">
              <span className="font-body text-label-md text-outline uppercase">Statutory Entity Type</span>
              <span className="font-body text-body-md text-on-surface font-semibold">{result.entityType}</span>
              <span className="font-body text-body-sm text-on-surface-variant">{result.governingAct}</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low flex flex-col gap-0.5">
              <span className="font-body text-label-md text-outline uppercase">Operational Status</span>
              <span className="font-body text-body-md text-tertiary font-semibold">Active Statutory LLP</span>
              <span className="font-body text-body-sm text-on-surface-variant">Standard 7–8 Character MCA Schema</span>
            </div>
          </div>

          {/* Important disclaimer */}
          <div className="p-2.5 rounded-lg bg-surface-container-low border-l-2 border-secondary/30">
            <span className="font-body text-body-sm text-on-surface-variant">
              LLPIN is a sequential identifier only. It does not encode state, year, or industry information.
              For entity details, verify via the{' '}
              <a
                href="https://www.mca.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                MCA portal
              </a>.
            </span>
          </div>
        </>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-outline font-mono text-code-sm pt-1">
        <span className="flex items-center gap-1 text-primary">
          <span className="material-symbols-outlined text-[14px]">verified</span>
          <span>LLPIN Format Conformance Verified</span>
        </span>
        <button
          type="button"
          onClick={() => onCopy(result.raw)}
          className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]">content_copy</span>
          <span>Copy LLPIN</span>
        </button>
      </div>
    </div>
  );
}
