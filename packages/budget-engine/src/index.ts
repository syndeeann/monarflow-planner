/**
 * @monarflow/budget-engine — every money, interest and planning calculation.
 * Pure TypeScript: no I/O, no Node-only or React Native-only APIs, so the
 * same code runs on the phone and on the server.
 */
export { formatPesos, isCentavos, parsePesos, sumCentavos } from './money';
export type { Centavos } from './money';

/** Bumped whenever a calculation changes, so plans can record which engine made them. */
export const ENGINE_VERSION = '0.1.0';
