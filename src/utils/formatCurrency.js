const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount into Indian Rupee notation (e.g., ₹75,00,000).
 * @param {number|string} amount
 * @returns {string}
 */
export function formatINR(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return '₹0';
  }
  return inrFormatter.format(numeric);
}

/**
 * Formats large INR values into a compact label (e.g., ₹75.0 L or ₹1.99 Cr).
 * @param {number|string} amount
 * @returns {string}
 */
export function formatCompactINR(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric) || numeric <= 0) return '₹0';
  if (numeric >= 10000000) {
    return `₹${(numeric / 10000000).toFixed(2)} Cr`;
  }
  if (numeric >= 100000) {
    return `₹${(numeric / 100000).toFixed(2)} L`;
  }
  return formatINR(numeric);
}

