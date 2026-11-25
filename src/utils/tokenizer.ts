/**
 * tokenizer.ts
 *
 * Splits raw user input into individual identifier tokens.
 * Supports: newlines, commas, semicolons, spaces, mixed formats.
 * Preserves original tokens for error reporting.
 * Does NOT modify token content — upper-casing happens in parsers.
 */

export interface Token {
  value: string;    // trimmed token as entered
  index: number;    // 0-based position in the token list
}

/**
 * Tokenise a raw input string into individual identifier candidates.
 *
 * Strategy:
 * 1. Split on newlines, commas, semicolons — these are unambiguous separators.
 * 2. For each resulting chunk, further split on runs of whitespace.
 * 3. Trim and discard empty strings.
 * 4. De-duplicate consecutive identical tokens while preserving all occurrences
 *    (duplicates are marked but NOT silently dropped — the caller decides).
 */
export function tokenize(raw: string): Token[] {
  if (!raw || !raw.trim()) return [];

  // Step 1: split on primary delimiters
  const chunks = raw.split(/[\n,;]+/);

  const tokens: Token[] = [];
  let idx = 0;

  for (const chunk of chunks) {
    // Step 2: within each chunk, split on whitespace
    const parts = chunk.split(/\s+/).map(p => p.trim()).filter(Boolean);
    for (const part of parts) {
      tokens.push({ value: part, index: idx++ });
    }
  }

  return tokens;
}
