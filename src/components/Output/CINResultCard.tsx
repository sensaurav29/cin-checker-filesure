import { ParsedCIN } from '../../types/identifier';

interface Props {
  result: ParsedCIN;
  cellNum: number;
  collapsed: boolean;
  onToggle: () => void;
  onCopy: (text: string) => void;
}

const SEGMENT_COLORS = [
  { bg: 'bg-primary-fixed',         text: 'text-on-primary-fixed',         sub: 'text-on-primary-fixed-variant', label: 'Listing' },
  { bg: 'bg-surface-container-highest', text: 'text-tertiary-container',    sub: 'text-tertiary',                 label: 'NIC Code' },
  { bg: 'bg-secondary-fixed',        text: 'text-on-secondary-fixed',       sub: 'text-secondary',                label: 'State' },
  { bg: 'bg-surface-container-highest', text: 'text-primary',               sub: 'text-on-surface-variant',       label: 'Year' },
  { bg: 'bg-primary-fixed-dim',      text: 'text-on-primary-fixed-variant', sub: 'text-primary',                  label: 'Class' },
  { bg: 'bg-surface-container',      text: 'text-on-surface',               sub: 'text-outline',                  label: 'Seq No' },
];

export function CINResultCard({ result, cellNum, collapsed, onToggle, onCopy }: Props) {
  const seg = result.segments;
  const isListed = result.listingChar === 'L';

  const segments = [
    seg.listing, seg.nic, seg.state, seg.year, seg.classification, seg.regNum,
  ];

  return (
    <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-card flex flex-col gap-space-sm transition-all">
      {/* Header row */}
      <div className="flex items-center justify-between border-b pb-2 border-surface-container">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-code-md text-primary font-bold px-2 py-0.5 rounded bg-primary-fixed shrink-0">
            [ {cellNum} ]:
          </span>
          <span className="font-mono text-code-lg text-on-surface font-semibold tracking-wider truncate">
            {result.raw}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className={`badge ${isListed
            ? 'bg-tertiary-fixed text-tertiary font-semibold'
            : 'bg-surface-container-high text-on-surface-variant font-medium'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isListed ? 'bg-tertiary' : 'bg-outline'}`} />
            {isListed ? 'Listed Public' : 'Unlisted Entity'}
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
          {/* Segmented Ribbon */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-body text-label-md text-on-surface-variant uppercase tracking-wider">
                Segmented Ribbon Anatomy (21 Chars):
              </span>
              <span className="font-mono text-code-sm text-outline hidden sm:block">Hover blocks to inspect</span>
            </div>
            <div className="grid grid-cols-6 gap-1 p-2 rounded-xl bg-surface-container-low shadow-inset-sm text-center font-mono text-code-md font-bold">
              {segments.map((seg, i) => {
                const c = SEGMENT_COLORS[i];
                return (
                  <div
                    key={c.label}
                    title={c.label}
                    className={`p-2 rounded-lg ${c.bg} ${c.text} shadow-segment hover:scale-105 transition-transform cursor-default`}
                  >
                    <span className="break-all text-xs sm:text-base">{seg}</span>
                    <span className={`block font-body text-[10px] uppercase font-normal ${c.sub} leading-tight mt-0.5`}>
                      {c.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Metadata grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
            <MetaCard label="Legal Classification" value={result.companyClass.code} sub={result.companyClass.name} valueClass="text-primary" />
            <MetaCard
              label="State & Registrar"
              value={`${result.state.name} (${result.state.code})`}
              sub={result.state.roc}
              valueClass="text-secondary"
            />
            <MetaCard
              label="Incorporation Year"
              value={String(result.incorporationYear)}
              sub="MCA Historical Index"
              valueClass="text-on-surface"
            />
            <div className="sm:col-span-2 p-2.5 rounded-xl bg-surface-container-low flex flex-col">
              <span className="font-body text-label-md text-outline uppercase">
                Industry Activity (NIC Div {result.nic.division})
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-mono text-code-md text-primary font-bold">NIC {result.nic.code}</span>
                <span className="font-body text-body-sm text-on-surface font-semibold">{result.nic.title}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-surface-container-low flex flex-col">
              <span className="font-body text-label-md text-outline uppercase">ROC Registration ID</span>
              <span className="font-mono text-code-md text-on-surface font-bold tracking-wider mt-0.5">{result.registrationNumber}</span>
              <span className="font-body text-body-sm text-on-surface-variant">Sequential Series</span>
            </div>
          </div>

          {/* Company class description */}
          <div className="p-2.5 rounded-lg bg-surface-container-low border-l-2 border-primary/30">
            <span className="font-body text-body-sm text-on-surface-variant">{result.companyClass.description}</span>
          </div>
        </>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between text-outline font-mono text-code-sm pt-1">
        <span className="flex items-center gap-1.5 text-tertiary">
          <span className="material-symbols-outlined text-[15px]">verified_user</span>
          <span>MCA-21 Format CIN — Syntactic Validation Only</span>
        </span>
        <button
          type="button"
          onClick={() => onCopy(result.raw)}
          className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]">content_copy</span>
          <span>Copy CIN</span>
        </button>
      </div>
    </div>
  );
}

function MetaCard({
  label, value, sub, valueClass,
}: {
  label: string; value: string; sub: string; valueClass?: string;
}) {
  return (
    <div className="p-2.5 rounded-xl bg-surface-container-low flex flex-col">
      <span className="font-body text-label-md text-outline uppercase">{label}</span>
      <span className={`font-headline text-headline-sm ${valueClass ?? 'text-on-surface'} mt-0.5`}>{value}</span>
      <span className="font-body text-body-sm text-on-surface-variant font-medium">{sub}</span>
    </div>
  );
}
