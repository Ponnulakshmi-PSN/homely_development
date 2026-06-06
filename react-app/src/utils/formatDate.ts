/**
 * formatDate
 * ----------
 * Converts an ISO date string to a human-readable format.
 *
 * @example
 *   formatDate("2024-06-15T10:30:00Z") → "Jun 15, 2024"
 */
export function formatDate(isoString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(isoString));
}

/**
 * truncate
 * --------
 * Clips a string to `maxLength` characters and appends an ellipsis.
 */
export function truncate(str: string, maxLength: number): string {
  return str.length > maxLength ? str.slice(0, maxLength).trimEnd() + "…" : str;
}
