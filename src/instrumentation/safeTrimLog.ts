// Utility to safely attempt trimming and log non-string values for debugging in runtime
export function safeTrimAndLog(value: unknown, label = ''): string | undefined {
  const trimmed = (typeof value === 'string' ? (value as string).trim() : (typeof value === 'number' || typeof value === 'boolean' ? String(value).trim() : undefined));
  if (typeof trimmed === 'undefined') {
    try {
      // Attach a stack trace so we know who called it
      const stack = new Error().stack;
      // In the extension host console, this will be visible and helps map to call site
      console.warn('[specstory:safeTrim] Non-string value encountered', { label, type: typeof value, value, stack });
    } catch (e) {
      // ignore logging errors
    }
  }
  return trimmed;
}

export default safeTrimAndLog;
