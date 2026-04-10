/**
 * Convert a domain to a URL-safe slug.
 * e.g. "langfuse.com" → "langfuse-com"
 */
export function generateSlug(domain: string): string {
  return domain.replace(/\./g, '-').toLowerCase().trim();
}

/**
 * Safely parse JSON from Claude's response.
 * Strips markdown fences and handles edge cases.
 */
export function safeJsonParse<T>(text: string): T {
  // Strip markdown code fences
  let clean = text
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  // Sometimes Claude wraps in extra text before/after JSON
  const jsonStart = clean.indexOf('{');
  const jsonEnd = clean.lastIndexOf('}');
  if (jsonStart !== -1 && jsonEnd !== -1) {
    clean = clean.slice(jsonStart, jsonEnd + 1);
  }

  return JSON.parse(clean) as T;
}

/**
 * Format large numbers into readable strings.
 * e.g. 17000 → "17K", 1500000 → "1.5M"
 */
export function formatNumber(n: number): string {
  if (n >= 1_000_000) {
    return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (n >= 1_000) {
    return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return n.toString();
}

/**
 * Format a date string to a readable format.
 */
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
