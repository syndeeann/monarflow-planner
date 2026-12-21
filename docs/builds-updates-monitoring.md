# Builds, OTA updates and monitoring

How MonarFlow Planner is built with **EAS**, updated over the air with **EAS Update**, and monitored with **Sentry** (crashes) and **PostHog** (product analytics). The code is already set up; this guide covers the one-time account setup and how to test it.

## What's in the repo

| Piece | Where | What it does |
| --- | --- | --- |
| Build profiles | `apps/mobile/eas.json` | `development` (dev client), `development-simulator`, `preview` (Android **APK**, iOS ad hoc), `production` (Android **AAB**, iOS App Store build) |
| Update channels | `eas.json` → `channel` | Each profile's builds listen to their own channel: `development`, `preview`, `production` |
| Update settings | `apps/mobile/app.json` | `runtimeVersion: { policy: "appVersion" }`, checks for updates on launch and applies them on the next launch |
| Crash reporting | `src/monitoring/sentry.ts`, `metro.config.js`, Sentry plugin in `app.json`, `app.config.js` | Starts only when `EXPO_PUBLIC_SENTRY_DSN` is set; Metro adds Debug IDs. EAS builds upload source maps **only when `SENTRY_AUTH_TOKEN` is set** (otherwise the upload is skipped so builds still succeed) |
| Analytics | `src/monitoring/analytics.ts` | Starts only when `EXPO_PUBLIC_POSTHOG_KEY` is set; sends one **App opened** event per launch |
| Hidden debug tools | `src/dev/DebugTools.tsx` | **Hold the "MonarFlow Planner" title for 2 seconds** to open; has **Test crash**. Not available in production builds |
| Settings template | `apps/mobile/.env.example` | Every variable the app reads |

**Privacy:** Sentry sends no IP, user, request or console data. PostHog has autocapture, session replay and person profiles off, and the event carries only app and build details (version, build, channel, update id), never amounts, names or notes.

Without any keys the app runs normally, with crash reporting and analytics off.

## One-time account setup (Syndee)

Do these in order. Free tiers are enough except the Apple Developer Program.

### 1. Expo / EAS

1. Create a free account at https://expo.dev/signup.
2. From the repo, link the project and turn on updates:

   ```bash
   cd apps/mobile
   corepack pnpm dlx eas-cli login
   corepack pnpm dlx eas-cli init            # adds extra.eas.projectId to app.json
   corepack pnpm dlx eas-cli update:configure # adds updates.url to app.json
   ```

3. Commit the `app.json` change in a PR. The project ID isn't secret.

### 2. Sentry

1. Create a free account at https://sentry.io, then a **React Native** project named `monarflow-mobile`.
2. Copy the **DSN** (*Settings → Projects → monarflow-mobile → Client Keys*).
3. Create an **auth token** with `project:releases` and `org:read` (*Settings → Auth Tokens*).

### 3. PostHog

1. Create a free account at https://posthog.com (US or EU cloud) and a project named `MonarFlow Planner`.
2. Copy the **Project API key** and note the host (`https://us.i.posthog.com` or `https://eu.i.posthog.com`).

### 4. Put the keys in EAS

```bash
cd apps/mobile
for env in preview production development; do
  corepack pnpm dlx eas-cli env:create --environment $env --name EXPO_PUBLIC_SENTRY_DSN --value "<DSN>" --visibility plaintext
  corepack pnpm dlx eas-cli env:create --environment $env --name EXPO_PUBLIC_POSTHOG_KEY --value "<PostHog key>" --visibility plaintext
  corepack pnpm dlx eas-cli env:create --environment $env --name EXPO_PUBLIC_POSTHOG_HOST --value "https://us.i.posthog.com" --visibility plaintext
done
corepack pnpm dlx eas-cli env:create --environment production --name SENTRY_AUTH_TOKEN --value "<auth token>" --visibility secret
corepack pnpm dlx eas-cli env:create --environment production --name SENTRY_ORG --value "<org slug>" --visibility plaintext
corepack pnpm dlx eas-cli env:create --environment production --name SENTRY_PROJECT --value "monarflow-mobile" --visibility plaintext
```

Repeat the three `SENTRY_*` lines for `preview` too, so preview builds also upload source maps. `EXPO_PUBLIC_*` values end up inside the app, so they must never be secrets. The DSN and PostHog key are designed to be public. The Sentry auth token is a secret and is only used at build time.

For local runs, copy `apps/mobile/.env.example` to `apps/mobile/.env.local` (git-ignored) and fill it in.

### 5. Firebase (Android push, FCM)

1. Create a project at https://console.firebase.google.com named `MonarFlow Planner`, then add an **Android app** with package `com.monarflow.planner`.
2. Download `google-services.json`. Don't commit it; it's uploaded to EAS as a file variable when push notifications are built.
3. *Project settings → Service accounts → Generate new private key*, then run `eas credentials` → Android → *Google Service Account Key for FCM V1* and upload the JSON.

### 6. Apple (iOS installers and push)

- **Apple Developer Program** (US$99/year) is required to install iOS builds on real iPhones (ad hoc `preview` builds) and for push notifications. Without it, only Simulator builds work.
- Register test iPhones: `eas device:create` (opens a link to install a profile on each phone).
- APNs key: `eas credentials` → iOS → *Push Notifications: Manage your Apple Push Notifications Key* → let EAS create it.

## Build, update and test

```bash
cd apps/mobile

# Installers for testers (Android APK + iOS ad hoc)
corepack pnpm dlx eas-cli build --profile preview --platform all

# Over-the-air update to preview builds (JS and asset changes only)
corepack pnpm dlx eas-cli update --channel preview --message "What changed"
```

**Checks after a preview build:**

1. **Install:** open the build link from EAS on the phone and install it.
2. **App opened:** open the app; in PostHog → *Activity*, an **App opened** event appears within a minute, with `app_env: preview`.
3. **Crash:** hold the title for 2 seconds → **Test crash**. The app closes. Reopen it (crashes upload on the next launch). In Sentry → *Issues*, *"MonarFlow test crash (debug tools)"* appears with a stack trace pointing at `src/dev/DebugTools.tsx`. That readable trace means the source maps worked.
4. **OTA update:** change a label, run `eas update --channel preview`, then fully close and reopen the app **twice**. The first launch downloads the update and the second shows it.

A native change (new native package, `app.json` plugin or permission change, version bump) needs a new build, not an update. `runtimeVersion` follows the app version, so builds and updates of different versions never mix.
