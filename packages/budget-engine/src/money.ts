/**
 * Money helpers. Every amount in MonarFlow is an integer number of centavos
 * (₱1.00 = 100). Never store or add pesos as floating-point numbers.
 */

/** An amount in centavos. Always a safe integer. */
export type Centavos = number;

const PESO_PATTERN = /^(-)?(\d{1,13})(?:\.(\d{1,2}))?$/;

/** True when the value is a whole number of centavos that JS can hold exactly. */
export function isCentavos(value: unknown): value is Centavos {
  return typeof value === 'number' && Number.isSafeInteger(value);
}

/**
 * Parse what the user typed ("1,234.5", "₱ 20000", "0.05") into centavos.
 * Returns null for anything that isn't a plain peso amount with up to 2 decimals.
 */
export function parsePesos(input: string): Centavos | null {
  const cleaned = input.replace(/[₱,\s]/g, '').replace(/^PHP/i, '');
  const match = PESO_PATTERN.exec(cleaned);
  if (!match) return null;
  const [, sign, whole = '0', fraction = ''] = match;
  const centavos = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return sign ? -centavos : centavos;
}

/** Format centavos as Philippine pesos, e.g. 123450 → "₱1,234.50", -5000 → "-₱50.00". */
export function formatPesos(amount: Centavos): string {
  if (!isCentavos(amount)) {
    throw new RangeError(`Expected whole centavos, got ${amount}`);
  }
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  const whole = Math.trunc(abs / 100)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const fraction = (abs % 100).toString().padStart(2, '0');
  return `${sign}₱${whole}.${fraction}`;
}

/** Add amounts in centavos, throwing if any input is not whole centavos. */
export function sumCentavos(amounts: readonly Centavos[]): Centavos {
  let total = 0;
  for (const amount of amounts) {
    if (!isCentavos(amount)) {
      throw new RangeError(`Expected whole centavos, got ${amount}`);
    }
    total += amount;
  }
  return total;
}
