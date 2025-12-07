import { describe, it, expect } from 'vitest';
import { toTrimmedString } from '../../src/utils/toTrimmedString';

describe('toTrimmedString integration', () => {
  it('does not throw for various types', () => {
    expect(() => toTrimmedString(null)).not.toThrow();
    expect(() => toTrimmedString(undefined)).not.toThrow();
    expect(() => toTrimmedString(123)).not.toThrow();
    expect(() => toTrimmedString({ a: 1 })).not.toThrow();
    expect(toTrimmedString('  hello ')).toBe('hello');
  });
});
