import { describe, expect, it } from 'vitest';

import { centavosSchema, healthResponseSchema, nonNegativeCentavosSchema } from './index';

describe('centavosSchema', () => {
  it('accepts whole centavos', () => {
    expect(centavosSchema.parse(916800)).toBe(916800);
  });
  it('rejects floats', () => {
    expect(centavosSchema.safeParse(91.68).success).toBe(false);
  });
  it('rejects negative amounts where not allowed', () => {
    expect(nonNegativeCentavosSchema.safeParse(-1).success).toBe(false);
  });
});

describe('healthResponseSchema', () => {
  const valid = {
    status: 'ok',
    service: 'monarflow-api',
    version: '0.1.0',
    engineVersion: '0.1.0',
    time: '2026-12-04T13:00:00.000Z',
  };
  it('accepts a valid response', () => {
    expect(healthResponseSchema.parse(valid)).toEqual(valid);
  });
  it('rejects unknown fields', () => {
    expect(healthResponseSchema.safeParse({ ...valid, extra: true }).success).toBe(false);
  });
});
