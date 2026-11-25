// Sample identifiers for quick-load presets and batch testing.

export interface SampleEntry {
  identifier: string;
  label: string;
  note?: string;
}

export const QUICK_PRESETS: SampleEntry[] = [
  { identifier: 'L17110MH1973PLC019786', label: 'Reliance Industries (CIN)' },
  { identifier: 'L85110KA1981PLC013115', label: 'Infosys Limited (CIN)' },
  { identifier: 'L28920MH1945PLC004520', label: 'Tata Motors (CIN)' },
  { identifier: 'AAA-1234',              label: 'Sample LLP (AAA-1234)' },
  { identifier: 'INVALID12345CIN',       label: 'Faulty String (Test Error)', note: 'error' },
];

export const BATCH_SAMPLES: SampleEntry[] = [
  { identifier: 'L17110MH1973PLC019786', label: 'Reliance Industries',      note: 'cin-listed' },
  { identifier: 'U72900KA2020PTC134567', label: 'Unlisted Pvt Tech',        note: 'cin-unlisted' },
  { identifier: 'AAA-1234',              label: 'LLP Partnership',          note: 'llpin' },
  { identifier: 'L99999DL2005GOI012345', label: 'Govt of India Corp',       note: 'cin-goi' },
  { identifier: 'INVALID12345CIN',       label: 'Malformed Vector',         note: 'error' },
];
