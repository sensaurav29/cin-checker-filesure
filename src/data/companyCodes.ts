// Company classification codes used in CIN positions 13–15.
// Source: MCA India — Companies Act 2013 & Companies Rules.
// Refs: MCA circular, cspratik.com (compilation), legalxindia.com

export interface CompanyClassRecord {
  name: string;
  description: string;
}

export const COMPANY_CODES: Record<string, CompanyClassRecord> = {
  PLC: {
    name: 'Public Limited Company',
    description: 'Listed or unlisted public entity with no cap on shareholder count.',
  },
  PTC: {
    name: 'Private Limited Company',
    description: 'Privately held entity with restricted share transferability.',
  },
  OPC: {
    name: 'One Person Company',
    description: 'Single-member corporatised entity under Section 2(62) of Companies Act 2013.',
  },
  NPL: {
    name: 'Not-for-Profit Company (Section 8)',
    description: 'Companies incorporated with charitable or promotional objectives under Section 8.',
  },
  FTC: {
    name: 'Subsidiary of Foreign Company',
    description: 'Indian subsidiary of a foreign company incorporated in India.',
  },
  FLC: {
    name: 'Financial Leasing Company',
    description: 'Specialised financial leasing institutional entity (Public Limited).',
  },
  GOI: {
    name: 'Government of India Company',
    description: 'Central PSU where Central Government holds ≥ 51% equity.',
  },
  SGC: {
    name: 'State Government Company',
    description: 'State PSU where State Government holds ≥ 51% equity.',
  },
  GAP: {
    name: 'General Association – Public',
    description: 'Recognised public associative enterprise.',
  },
  GAT: {
    name: 'General Association – Private',
    description: 'Recognised private associative enterprise.',
  },
  ULL: {
    name: 'Unlimited Liability Company (Public)',
    description: 'Public company where members hold unlimited personal liability.',
  },
  ULT: {
    name: 'Unlimited Liability Company (Private)',
    description: 'Private company where members hold unlimited personal liability.',
  },
};
