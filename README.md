# FileSure — CIN & LLPIN Checker

A production-quality web application for validating and decoding Indian corporate identifiers: **Corporate Identification Numbers (CIN)** and **Limited Liability Partnership Identification Numbers (LLPIN)**.

Built for CAs, lawyers, compliance officers and business owners who need fast, reliable structural parsing of MCA-issued identifiers.

---

## Project Overview

FileSure performs **client-side, deterministic syntactic validation** of CIN and LLPIN strings against their documented MCA formats. It decodes all structured fields embedded in a CIN, provides specific error diagnostics for invalid identifiers, and supports batch processing of hundreds of identifiers at once.

> **Important:** FileSure performs **format validation only**. It does **not** verify that an identifier exists in the MCA registry. Registry verification requires a live connection to the MCA portal (`mca.gov.in`).

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | UI component framework |
| TypeScript 5 | Type-safe application logic |
| Vite 5 | Build tool and dev server |
| Tailwind CSS 3 | Utility-first styling (custom design tokens) |
| Vitest 2 | Unit testing framework |

No backend required. All validation logic runs entirely in the browser.

---

## Installation

```bash
# Clone the repository
git clone <repo-url>
cd "CIN Checker"

# Install dependencies
npm install
```

---

## Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server (http://localhost:5173) |
| `npm run build` | TypeScript check + production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run all unit tests (single pass) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

---

## Production Build

```bash
npm run build
# Output: dist/index.html + dist/assets/
```

The build output is a fully static site that can be served from any CDN or static hosting provider (Netlify, Vercel, GitHub Pages, etc.).

---

## CIN Format

A **Corporate Identification Number (CIN)** is a 21-character alphanumeric code assigned by the Registrar of Companies (ROC) under the Ministry of Corporate Affairs (MCA).

```
L  17110  MH  1973  PLC  019786
│  │      │   │     │    └── ROC registration number (6 digits)
│  │      │   │     └────── Company classification (3 chars)
│  │      │   └──────────── Incorporation year (4 digits)
│  │      └──────────────── State/UT code (2 chars)
│  └─────────────────────── NIC industry code (5 digits)
└────────────────────────── Listing status: L=Listed, U=Unlisted
```

### Listing Status (Position 1)
- `L` — Listed on a recognised stock exchange
- `U` — Unlisted

### NIC Industry Code (Positions 2–6)
5-digit code from the National Industrial Classification 2008 (NIC 2008), published by the Ministry of Statistics and Programme Implementation (MoSPI). The first 2 digits identify the industry division.

### State/UT Code (Positions 7–8)
2-letter code for the Indian state or union territory where the ROC is located. All 36 states/UTs are supported.

### Incorporation Year (Positions 9–12)
4-digit calendar year. Valid range: 1800–current year (pre-independence companies exist).

### Company Classification (Positions 13–15)
| Code | Type |
|---|---|
| PLC | Public Limited Company |
| PTC | Private Limited Company |
| OPC | One Person Company |
| NPL | Not-for-Profit Company (Section 8) |
| FTC | Subsidiary of Foreign Company |
| FLC | Financial Leasing Company |
| GOI | Government of India Company |
| SGC | State Government Company |
| GAP | General Association – Public |
| GAT | General Association – Private |
| ULL | Unlimited Liability Company (Public) |
| ULT | Unlimited Liability Company (Private) |

### ROC Registration Number (Positions 16–21)
6-digit sequential number assigned by the Registrar of Companies.

---

## LLPIN Format

A **Limited Liability Partnership Identification Number (LLPIN)** is a 7-character alphanumeric code assigned to every LLP incorporated under the LLP Act 2008.

```
AAA  -  1234
│        └── Sequential 4-digit registration number
└─────────── 3-letter alphabetical series (AAA, AAB, ... ZZZ)
```

**Key distinction from CIN:** LLPIN encodes no state, year, NIC, or listing information. It is a pure sequential identifier. FileSure displays only entity type and governing act for valid LLPINs.

**Accepted formats:** `AAA-1234` (with hyphen) or `AAA1234` (without hyphen — normalised automatically).

---

## Validation Architecture

```
User Input (raw string)
    │
    ▼
tokenizer.ts
    Split on: newlines, commas, semicolons, whitespace
    Preserve: duplicates, original token text
    │
    ▼ [Token[]]
identifierClassifier.ts
    Route each token:
    1. LLPIN pattern  → llpinParser.ts
    2. CIN (21 chars) → cinParser.ts
    3. Unknown        → error result
    │
    ├── cinParser.ts
    │   ├── Length check (must be 21)
    │   ├── Listing char (L or U)
    │   ├── NIC code (5 digits)
    │   ├── State code (lookup table)
    │   ├── Year range (1800–present)
    │   ├── Company code (lookup table)
    │   └── Reg number (6 digits)
    │
    ├── llpinParser.ts
    │   ├── Format match [A-Z]{3}-?[0-9]{4}
    │   └── Specific error messages for near-misses
    │
    ▼
ValidationResult[]  →  UI rendering
```

### Separation of concerns
- **Tokenizer:** purely splits input, no validation
- **Parsers:** purely validate, no UI concerns
- **Classifier:** purely dispatches, no parsing logic
- **Hook:** `useIdentifierAnalyzer.ts` — connects logic to React state
- **Components:** purely render, no business logic

---

## Limitations

1. **Format validation only.** FileSure validates that an identifier *conforms to the documented MCA format*. It does not check whether the identifier *exists* in the MCA database. A syntactically valid CIN may correspond to a dissolved, struck-off, or non-existent company.

2. **NIC code resolution.** The NIC 5-digit code is validated to confirm it contains 5 numeric digits; the first 2 digits are used to look up the NIC 2008 division description. Full 5-digit NIC code validation would require the complete NIC 2008 dataset.

3. **Company classification codes.** The 12 codes implemented cover all codes documented in multiple MCA compliance references. Historical or jurisdiction-specific codes not in the documented list will be flagged as unrecognised.

4. **LLPIN series range.** LLPIN series letters (AAA–ZZZ) are accepted without range validation. MCA assigns them sequentially but the current upperbound is not publicly documented.

5. **No live MCA lookup.** Real-time registry status (active/struck-off/dissolved) requires the MCA API, which requires authentication and is outside the scope of this tool.

---

## Sources

| Format | Source |
|---|---|
| CIN structure | Ministry of Corporate Affairs, Companies Act 2013 — Section 7 |
| CIN company codes | MCA circular, legalxindia.com compilation, cspratik.com |
| State/ROC codes | MCA India — ROC jurisdiction list |
| LLPIN format | MCA India — LLP Act 2008, MCA portal |
| NIC 2008 codes | Ministry of Statistics & PI — NIC 2008 document (mospi.gov.in) |

---

## Running Locally

```bash
npm run dev
# Open http://localhost:5173
```

The app works fully offline — no network calls are made during validation.
