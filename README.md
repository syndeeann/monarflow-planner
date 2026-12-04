# MonarFlow Planner

An offline-first budget planner for iOS and Android. Record your loans, credit cards, debts, needs, wants and savings; when income arrives, MonarFlow splits it into a plan that pays at least every minimum due and puts the rest where it saves the most interest.

## Repository layout

```
apps/
  mobile/          Expo (React Native) app for iOS and Android
packages/
  ui/              Shared React Native components and design tokens
```

Coming in the next part of this story: `apps/api` (NestJS), `packages/budget-engine` and `packages/schemas`.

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

## How we work

See [WORKFLOW.md](WORKFLOW.md) for branches, Jira statuses, PRs and releases.
