import * as Sentry from '@sentry/react-native';
import * as Updates from 'expo-updates';

import { env } from '../config/env';

let started = false;

/**
 * Starts crash reporting when a Sentry DSN is configured; does nothing otherwise.
 * Privacy: no IP address, no user data, no request bodies, no breadcrumbs with
 * console text (amounts and names must never leave the phone this way).
 */
export function initSentry(): boolean {
  if (started || !env.sentryDsn) return started;

  Sentry.init({
    dsn: env.sentryDsn,
    environment: env.appEnv,
    sendDefaultPii: false,
    attachScreenshot: false,
    attachViewHierarchy: false,
    tracesSampleRate: env.appEnv === 'production' ? 0.1 : 1,
    beforeBreadcrumb: (breadcrumb) => (breadcrumb.category === 'console' ? null : breadcrumb),
    beforeSend: (event) => {
      delete event.user;
      delete event.request;
      return event;
    },
  });

  Sentry.setTag('update_channel', Updates.channel ?? 'none');
  if (Updates.updateId) Sentry.setTag('update_id', Updates.updateId);

  started = true;
  return started;
}

export { Sentry };
