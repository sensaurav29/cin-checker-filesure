import { SampleEntry } from '../../data/sampleData';

interface Props {
  presets: SampleEntry[];
  onLoadPreset: (identifier: string, label: string) => void;
  onLoadBatch: () => void;
}

export function HeroSection({ presets, onLoadPreset, onLoadBatch }: Props) {
  return (
    <section className="py-space-xl flex flex-col items-center text-center max-w-5xl mx-auto px-4">
      {/* Engine badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low shadow-inset-sm mb-space-md">
        <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
        <span className="font-body text-label-md text-primary font-semibold tracking-wider uppercase">
          Statutory Identifier Engine v2.4
        </span>
        <span className="font-mono text-code-sm text-outline px-1.5 py-0.5 bg-surface-container rounded">
          MCA21 / LLPA-2008
        </span>
      </div>

      {/* Headline */}
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight max-w-4xl">
        Instant Indian Company &amp; LLP Identifier Decoder
      </h1>
      <p className="mt-space-sm font-body text-body-lg text-on-surface-variant max-w-3xl">
        Every registered Indian joint-stock company carries a statutory{' '}
        <span className="font-mono text-code-md text-primary font-semibold">21-character CIN</span>{' '}
        (e.g.{' '}
        <code className="font-mono text-code-md text-on-surface bg-surface-container px-1.5 py-0.5 rounded">
          L17110MH1973PLC019786
        </code>
        ) and every Limited Liability Partnership operates under an alphanumeric{' '}
        <span className="font-mono text-code-md text-secondary font-semibold">LLPIN</span>{' '}
        (e.g.{' '}
        <code className="font-mono text-code-md text-on-surface bg-surface-container px-1.5 py-0.5 rounded">
          AAA-1234
        </code>
        ).
      </p>

      {/* 3-step guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md w-full mt-space-lg text-left">
        <StepCard
          step="STEP 01"
          stepColor="text-primary bg-primary-fixed"
          icon="input"
          title="Paste or Type"
          desc="Input one or multiple identifiers separated by line breaks. Supports CIN, LLPIN, and batch inputs."
        />
        <StepCard
          step="STEP 02"
          stepColor="text-secondary bg-secondary-fixed"
          icon="bolt"
          title="Trigger Kernel"
          desc={<>Click Analyze or press <kbd className="font-mono text-code-sm bg-surface-container px-1 rounded text-on-surface">Shift + Enter</kbd> to execute client-side regex &amp; registry validation.</>}
        />
        <StepCard
          step="STEP 03"
          stepColor="text-tertiary bg-tertiary-fixed"
          icon="data_object"
          title="Inspect Anatomy"
          desc="Review extracted metadata: NIC industry domain, ROC state jurisdiction, incorporation year, and ownership classification."
        />
      </div>

      {/* Quick presets bar */}
      <div className="w-full mt-space-md p-space-sm rounded-xl bg-surface-container-low flex flex-wrap items-center justify-between gap-space-sm shadow-inset-sm">
        <div className="flex items-center gap-2 pl-2">
          <span className="material-symbols-outlined text-primary text-[18px]">bookmark_added</span>
          <span className="font-body text-label-md text-on-surface uppercase tracking-wider">Quick Presets:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {presets.map((p) => (
            <button
              key={p.identifier}
              type="button"
              onClick={() => {
                if (p.note === 'error') {
                  onLoadPreset(p.identifier, p.label);
                } else {
                  onLoadPreset(p.identifier, p.label);
                }
              }}
              className={`preset-chip ${p.note === 'error'
                ? 'bg-error-container text-on-error-container shadow-[2px_2px_6px_rgba(186,26,26,0.15)] hover:opacity-90'
                : ''
              }`}
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onLoadBatch}
            className="preset-chip text-primary font-semibold"
          >
            Load All Samples
          </button>
        </div>
      </div>
    </section>
  );
}

interface StepCardProps {
  step: string;
  stepColor: string;
  icon: string;
  title: string;
  desc: React.ReactNode;
}

function StepCard({ step, stepColor, icon, title, desc }: StepCardProps) {
  return (
    <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-card-sm flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className={`font-mono text-code-sm font-semibold px-2 py-0.5 rounded-full ${stepColor}`}>
          {step}
        </span>
        <span className="material-symbols-outlined text-outline text-[20px]">{icon}</span>
      </div>
      <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
      <p className="font-body text-body-sm text-on-surface-variant">{desc}</p>
    </div>
  );
}
