# MonarFlow Planner

An offline-first budget planner for iOS and Android. Record your loans, credit cards, debts, needs, wants and savings; when income arrives, MonarFlow splits it into a plan that pays at least every minimum due and puts the rest where it saves the most interest.

## Repository layout

```
apps/
  mobile/          Expo (React Native) app for iOS and Android
  api/             NestJS API (cloud backup, sync, AI advisor) — optional; the app works without it
packages/
  budget-engine/   Pure TypeScript money, interest and planning maths (runs on phone and server)
  schemas/         Zod schemas shared by app forms and API validation
  ui/              Shared React Native components and design tokens
```

Money is always stored as whole **centavos** (₱1.00 = 100). Use `parsePesos` / `formatPesos` from `@monarflow/budget-engine`; never do peso maths with floats.

`budget-engine` and `schemas` build to `dist/` for Node (the API) and give Metro their TypeScript source through the `react-native` export condition, so the phone and server run the same code. `pnpm typecheck` and `pnpm test` build them first automatically.

## Prerequisites

| Tool | Version |
| --- | --- |
| Node.js | 22 LTS (see `.nvmrc`) |
| pnpm | 10.28.0 via Corepack: run `corepack pnpm ...`, or enable it into `~/.local/bin` ([how](docs/ios-setup.md#5-pnpm-through-corepack)) |
| Expo Go or a dev build | For running on a phone |
| Xcode 26+ (macOS only) | iOS Simulator builds |
| Android Studio + SDK 36 | Android emulator builds |

## Getting started

```bash
nvm use            # Node 22
corepack pnpm -v   # pnpm 10.28.0 via Corepack (no admin rights needed; see docs/ios-setup.md)
pnpm install
pnpm typecheck     # turbo run typecheck across all packages
pnpm --filter mobile start   # starts Metro; press i for iOS, a for Android
```

## Android development build

The app runs as an Expo **development build** (`expo-dev-client`), not Expo Go.

**One-time setup**

1. Install **Android Studio** (latest stable). In *SDK Manager* install **Android 16 (API 36)** SDK Platform, *Android SDK Build-Tools 36*, *Platform-Tools* and *Command-line Tools*.
2. Use **JDK 17** (Android Studio's bundled JBR 17 works). Check with `java -version`.
3. Add to your shell profile:
   ```bash
   export ANDROID_HOME="$HOME/Library/Android/sdk"   # Windows: %LOCALAPPDATA%\Android\Sdk, Linux: $HOME/Android/Sdk
   export PATH="$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator"
   ```
4. In *Device Manager* create a **Pixel** emulator with the **API 36 (Android 16)** system image.

**Run on the emulator**

```bash
# start the API 36 emulator first, then:
pnpm --filter mobile android
```

The first build takes several minutes. Edits to `App.tsx` then appear instantly (fast refresh); rebuild only after adding a native package or changing `app.json`.

**Run on a phone**

Enable *Developer options → USB debugging*, connect by USB, accept the prompt on the phone, check `adb devices` lists it, then run `pnpm --filter mobile android` again and pick the phone.

**SDK levels** are set through `expo-build-properties` in `apps/mobile/app.json`: minSdk **26** (Android 8.0), compileSdk **37** (required by Expo SDK 58 / React Native 0.88), targetSdk **36**. The `android/` and `ios/` folders are generated (Continuous Native Generation) and git-ignored; to inspect them run `npx expo prebuild --platform android` in `apps/mobile` and look at `android/gradle.properties` (`android.minSdkVersion=26`, `android.targetSdkVersion=36`), which `android/app/build.gradle` reads.

## iOS development build (macOS only)

> Full guide with every tool, how to install it, and troubleshooting: **[docs/ios-setup.md](docs/ios-setup.md)**.

**One-time setup**

1. Install **Xcode 26.4 or newer** from the App Store, open it once and accept any extra components it offers (including the **iOS Simulator** runtime).
2. Point the command-line tools at Xcode: `sudo xcode-select -s /Applications/Xcode.app`.
3. Install **CocoaPods** and **Watchman**: `brew install cocoapods watchman`.

**Run on the Simulator**

```bash
pnpm --filter mobile ios
```

The first build takes several minutes (it installs pods and compiles the native app). After that, edits to `App.tsx` appear instantly (fast refresh); rebuild only after adding a native package or changing `app.json`.

**Run on an iPhone**

1. Connect the iPhone by cable, tap *Trust This Computer*, and turn on *Settings → Privacy & Security → Developer Mode* (the phone restarts).
2. Run `pnpm --filter mobile ios --device` and pick the phone.
3. The first time, Xcode needs a signing team: open `apps/mobile/ios/MonarFlowPlanner.xcworkspace`, select the *MonarFlowPlanner* target → *Signing & Capabilities*, and choose your Apple team.

**Signing for shared builds** (TestFlight internal testing and ad hoc installers) is handled by **EAS**: `eas.json` has `development`, `development-simulator`, `preview` and `production` profiles, and `eas build` creates and stores the certificates and provisioning profiles. The bundle ID `com.monarflow.planner` must be registered in the Apple Developer account first (EAS can do this on the first `eas build -p ios`).

**Deployment target** is **iOS 16.4**, set through `expo-build-properties` in `apps/mobile/app.json` (also the lowest version Expo SDK 58 and React Native 0.88 support). To check it: open the workspace in Xcode → *MonarFlowPlanner* target → *General* → *Minimum Deployments*.

## Code quality: lint, tests and E2E

| Command | What it does |
| --- | --- |
| `pnpm lint` | ESLint in every package (shared `eslint.config.mjs`), then `prettier --check` on the repo |
| `pnpm format` | Rewrites files with Prettier |
| `pnpm test` | Unit tests in every package: Jest with `jest-expo` / `@react-native/jest-preset` for the app and UI package, Vitest for the Node packages |
| `pnpm test:e2e` | Runs the Maestro flows in `e2e/` against a running Simulator or emulator |

**Maestro (E2E)** needs Java 17 and the Maestro CLI:

```bash
brew install --cask temurin@17          # skip if Java 17 is already installed
curl -fsSL "https://get.maestro.mobile.dev" | bash
```

Then start the app (`pnpm --filter mobile ios` or `android`) and run `maestro test e2e/smoke.yaml`. The flow handles the dev-client launcher and dev menu, so it works with a development build or a standalone preview build. Screens expose `testID`s (for example `home-subtitle`) so tests target elements rather than wording.

## Builds, OTA updates and monitoring

EAS build profiles, EAS Update channels, Sentry crash reporting and PostHog analytics: see **[docs/builds-updates-monitoring.md](docs/builds-updates-monitoring.md)**. Hold the app title for 2 seconds to open the hidden debug tools (not in production builds).

## Useful scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs every package's `dev` task through Turborepo |
| `pnpm typecheck` | TypeScript strict check for all workspaces |
| `pnpm lint` | Lint all workspaces |
| `pnpm test` | Run all tests |
| `pnpm --filter mobile android` | Build and run the Android app |
| `pnpm --filter mobile ios` | Build and run the iOS app (macOS) |
| `pnpm --filter @monarflow/api build && pnpm --filter @monarflow/api start` | Run the API on http://localhost:3000/v1 (`GET /v1/health`) |
| `pnpm --filter @monarflow/budget-engine test` | Run the budget engine tests |

## How we work

See [WORKFLOW.md](WORKFLOW.md) for branches, Jira statuses, PRs and releases.
