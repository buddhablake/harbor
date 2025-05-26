/**
 * Date utilities that handle timezone-aware date operations
 * to prevent off-by-one date bugs in forms and displays
 */

/**
 * Gets today's date in YYYY-MM-DD format in the user's local timezone
 * This prevents the timezone conversion issues that cause off-by-one date bugs
 */
export function getTodayLocalDateString(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Converts a Date object to YYYY-MM-DD format in the user's local timezone
 * This ensures the date picker shows the correct date when editing
 */
export function dateToLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Converts a YYYY-MM-DD date string to a Date object at local midnight
 * This prevents timezone conversion issues when storing dates
 */
export function localDateStringToDate(dateString: string): Date {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Formats a date string for display in the user's local timezone
 * This ensures the table shows the correct date
 */
export function formatDateForDisplay(dateString: string): string {
  // Parse the date string as a local date to avoid timezone conversion
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/**
 * Formats a Date object for display in the user's local timezone
 */
export function formatDateObjectForDisplay(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
