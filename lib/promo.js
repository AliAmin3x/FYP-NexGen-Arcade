// Promo codes come from PROMO_CODES ("CODE:percent,CODE2:percent"), e.g. "NEXGEN20:20".
const DEFAULT_CODES = "NEXGEN20:20";

function parseCodes() {
  const map = new Map();
  for (const entry of (process.env.PROMO_CODES || DEFAULT_CODES).split(",")) {
    const [code, percent] = entry.split(":").map((s) => s?.trim());
    const value = Number(percent);
    if (code && value > 0 && value <= 100) map.set(code.toUpperCase(), value / 100);
  }
  return map;
}

/** Returns the discount as a fraction (0.2 for 20%), or 0 for an unknown code. */
export function getDiscount(code) {
  if (!code) return 0;
  return parseCodes().get(String(code).trim().toUpperCase()) || 0;
}
