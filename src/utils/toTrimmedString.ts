/**
 * Safe coercion / trimming helper for string-like values.
 * Returns a trimmed string for strings/numbers/booleans, undefined otherwise.
 */
export function toTrimmedString(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;

  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number' || typeof value === 'boolean') return String(value).trim();

  return undefined;
}

export default toTrimmedString;
