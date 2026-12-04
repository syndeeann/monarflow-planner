import { z } from 'zod';

/** An amount in whole centavos (₱1.00 = 100). Never a float. */
export const centavosSchema = z.number().int().refine(Number.isSafeInteger, {
  message: 'Amount is too large',
});

/** An amount in whole centavos that can't be negative (balances, payments, income). */
export const nonNegativeCentavosSchema = centavosSchema.refine((value) => value >= 0, {
  message: 'Amount cannot be negative',
});

/** Record ids are UUIDs created on the phone, so records can be made offline. */
export const idSchema = z.uuid();

/** Calendar date without time, e.g. a due date: "2026-12-15". */
export const isoDateSchema = z.iso.date();
