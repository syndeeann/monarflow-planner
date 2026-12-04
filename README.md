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
| pnpm | 10.28.0 (`corepack enable` picks it up from `package.json`) |
| Expo Go or a dev build | For running on a phone |
| Xcode 26+ (macOS only) | iOS Simulator builds |
| Android Studio + SDK 36 | Android emulator builds |

## Getting started

```bash
nvm use            # Node 22
corepack enable    # pnpm 10.28.0
pnpm install
pnpm typecheck     # turbo run typecheck across all packages
pnpm --filter mobile start   # starts Metro; press i for iOS, a for Android
```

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
