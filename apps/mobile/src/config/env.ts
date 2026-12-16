/**
 * Runtime settings read from EXPO_PUBLIC_* variables. They are set per EAS
 * build profile (eas.json) or in apps/mobile/.env.local for local runs.
 * Every value is optional: the app works offline and without any of them.
 */
export type AppEnv = 'development' | 'preview' | 'production';

function readAppEnv(value: string | undefined): AppEnv {
  return value === 'preview' || value === 'production' ? value : 'development';
}

function optional(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export const env = {
  appEnv: readAppEnv(process.env.EXPO_PUBLIC_APP_ENV),
  sentryDsn: optional(process.env.EXPO_PUBLIC_SENTRY_DSN),
  posthogKey: optional(process.env.EXPO_PUBLIC_POSTHOG_KEY),
  posthogHost: optional(process.env.EXPO_PUBLIC_POSTHOG_HOST) ?? 'https://us.i.posthog.com',
} as const;

/** The hidden "Test crash" tools are available everywhere except production builds. */
export const debugToolsEnabled = env.appEnv !== 'production';
