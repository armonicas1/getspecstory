import { describe, it, expect } from 'vitest';
import { toTrimmedString } from '../src/safeTrim';

describe('toTrimmedString', () => {
  it('trims strings', () => {
    expect(toTrimmedString('  hello  ')).toBe('hello');
    expect(toTrimmedString('nochange')).toBe('nochange');
  });

  it('coerces numbers and trims', () => {
    expect(toTrimmedString(123)).toBe('123');
    expect(toTrimmedString(0)).toBe('0');
  });

  it('coerces booleans to string', () => {
    expect(toTrimmedString(true)).toBe('true');
    expect(toTrimmedString(false)).toBe('false');
  });

  it('returns undefined for null/undefined', () => {
    expect(toTrimmedString(null)).toBeUndefined();
    expect(toTrimmedString(undefined)).toBeUndefined();
  });

  it('returns undefined for objects/arrays', () => {
    expect(toTrimmedString({ a: 1 })).toBeUndefined();
    expect(toTrimmedString(['a', 'b'])).toBeUndefined();
  });
});
