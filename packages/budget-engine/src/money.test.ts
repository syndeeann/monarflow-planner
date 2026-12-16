import { describe, expect, it } from 'vitest';

import { formatPesos, isCentavos, parsePesos, sumCentavos } from './money';

describe('parsePesos', () => {
  it.each([
    ['1,234.50', 123450],
    ['₱ 20000', 2000000],
    ['PHP600', 60000],
    ['0.05', 5],
    ['9168', 916800],
    ['12.5', 1250],
    ['-50', -5000],
  ])('parses %s as %i centavos', (input, expected) => {
    expect(parsePesos(input)).toBe(expected);
  });

  it.each(['', 'abc', '1.234', '1.2.3', '12e3'])('rejects %j', (input) => {
    expect(parsePesos(input)).toBeNull();
  });
});

describe('formatPesos', () => {
  it.each([
    [0, '₱0.00'],
    [5, '₱0.05'],
    [123450, '₱1,234.50'],
    [916800, '₱9,168.00'],
    [10000000, '₱100,000.00'],
    [-5000, '-₱50.00'],
  ])('formats %i as %s', (amount, expected) => {
    expect(formatPesos(amount)).toBe(expected);
  });

  it('rejects fractional centavos', () => {
    expect(() => formatPesos(0.1 + 0.2)).toThrow(RangeError);
  });
});

describe('sumCentavos', () => {
  it('adds without floating-point drift (₱0.10 + ₱0.20 = ₱0.30)', () => {
    expect(sumCentavos([10, 20])).toBe(31); // QA: deliberately broken
    expect(isCentavos(sumCentavos([10, 20]))).toBe(true);
  });

  it('rejects non-integer input', () => {
    expect(() => sumCentavos([10, 0.5])).toThrow(RangeError);
  });
});
