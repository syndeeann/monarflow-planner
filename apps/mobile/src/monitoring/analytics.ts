import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import PostHog from 'posthog-react-native';

import { env } from '../config/env';

let client: PostHog | null = null;

/** PostHog client when a project key is configured; null otherwise (app works without it). */
export function getAnalytics(): PostHog | null {
  if (client || !env.posthogKey) return client;
  client = new PostHog(env.posthogKey, {
    host: env.posthogHost,
    // Privacy: no autocapture of taps or screen text, no session replay, no person profiles.
    captureAppLifecycleEvents: false,
    enableSessionReplay: false,
    personProfiles: 'never',
  });
  return client;
}

/**
 * Records one "App opened" event per launch. Only app/build metadata is sent:
 * never amounts, names, notes or anything the user typed.
 */
export function trackAppOpened(): void {
  getAnalytics()?.capture('App opened', {
    app_env: env.appEnv,
    app_version: Application.nativeApplicationVersion ?? 'unknown',
    build_number: Application.nativeBuildVersion ?? 'unknown',
    update_channel: Updates.channel ?? 'none',
    update_id: Updates.updateId ?? 'embedded',
  });
}
