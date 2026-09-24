/**
 * Shared utility functions used across the application.
 */

/** Format a number as USD currency (e.g. $1,234.56) */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

/** Format a date string or Date object as "Jan 1, 2025" */
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

/** Clamp a string to a maximum length */
export function truncate(str, maxLen = 30) {
  return str.length > maxLen ? `${str.slice(0, maxLen)}…` : str;
}

/**
 * Expense categories – kept in sync with the server model.
 * If you add a category on the server, add it here too.
 */
export const CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Housing',
  'Utilities',
  'Education',
  'Travel',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

/** Map transaction type to a Tailwind colour pair [bg, text] */
export const TYPE_COLORS = {
  income: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-600 dark:text-emerald-400' },
  expense: { bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-600 dark:text-rose-400' },
};
