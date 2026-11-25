export function Footer() {
  return (
    <footer className="w-full bg-surface-container-low py-space-lg shadow-[0_-1px_6px_rgba(0,0,0,0.02)] mt-auto">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-margin flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-left">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="font-headline text-headline-sm text-on-surface">FileSure</span>
            <span className="font-mono text-code-sm text-on-surface-variant">v1.0.0 (Kernel MCA21-r1)</span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant max-w-xl">
            FileSure is an analytical utility for structural parsing and schema validation of Indian corporate identity numbers.{' '}
            <strong>Not affiliated with the Ministry of Corporate Affairs (MCA).</strong>{' '}
            Format validation only — not a registry verification service.
          </p>
        </div>
        <div className="flex flex-col md:items-end gap-1">
          <div className="flex items-center gap-space-md font-body text-body-sm text-on-surface-variant">
            <a
              href="https://www.mca.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              MCA Portal
            </a>
            <a
              href="https://mospi.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              NIC Code Reference
            </a>
          </div>
          <span className="font-mono text-code-sm text-outline">
            © 2025 FileSure — Format validation, not registry lookup
          </span>
        </div>
      </div>
    </footer>
  );
}
