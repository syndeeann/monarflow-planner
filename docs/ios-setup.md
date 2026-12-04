# iOS setup: test MonarFlow Planner on a Mac with Xcode

This guide lists everything you need on a Mac to build MonarFlow Planner and run it on the **iOS Simulator** or a real **iPhone**, with the commands to install each tool.

> **Only on macOS.** iOS apps can only be built on a Mac with Xcode. On Windows or Linux, use an EAS cloud build instead (see [Without a Mac](#without-a-mac-eas-cloud-build)).

## What you need

| Tool | Version | What it's for | Check it's installed |
| --- | --- | --- | --- |
| macOS | 15 Sequoia or newer | Needed by Xcode 26 | ` > About This Mac` |
| Xcode | 26.4 or newer | Compiles the iOS app; includes the iOS Simulator | `xcodebuild -version` |
| Xcode Command Line Tools | Same as Xcode | `git`, compilers used by the build | `xcode-select -p` |
| Homebrew | Latest | Installs CocoaPods and Watchman | `brew --version` |
| CocoaPods | Latest | Installs the app's native iOS libraries (pods) | `pod --version` |
| Watchman | Latest | Watches files so code changes reload instantly | `watchman --version` |
| Node.js | 22 LTS | Runs Expo, Metro and the build scripts | `node -v` → `v22.x` |
| pnpm | 10.28.0 | Installs the project's packages (via Corepack, comes with Node) | `corepack pnpm -v` |
| Git | Any recent | Downloads the code | `git --version` |
| iPhone (optional) | iOS 16.4 or newer | Testing on a real device | *Settings → General → About* |
| Apple ID / Apple Developer account (optional) | Free Apple ID for your own iPhone; paid account for builds shared with testers | Code signing | — |

You need about **40 GB of free disk space**: about 15 GB for Xcode, 8 GB for a Simulator runtime, plus build caches.

## Step-by-step install

Do these once, in order. Run the commands in the **Terminal** app.

### 1. Xcode

1. Install **Xcode** from the Mac App Store. It's large, so allow 30–60 minutes.
2. Open Xcode once. Accept the license, and let it install the extra components it offers.
3. When Xcode asks which platforms to download, tick **iOS**. Or do it later in *Xcode → Settings → Components* and download the latest **iOS Simulator**.
4. Point the command-line tools at Xcode. This asks for your Mac password:

   ```bash
   sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
   ```

5. Check:

   ```bash
   xcode-select -p      # → /Applications/Xcode.app/Contents/Developer
   xcodebuild -version  # → Xcode 26.x
   ```

### 2. Homebrew

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

It asks for your Mac password and for Return to confirm. On Apple silicon Macs (M1 and newer), add Homebrew to your shell so `brew` works in every new Terminal window:

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
brew --version
```

### 3. CocoaPods and Watchman

```bash
brew install cocoapods watchman
pod --version
watchman --version
```

### 4. Node.js 22

Pick **one** of these:

- **Option A: Homebrew** (simplest)

  ```bash
  brew install node@22
  brew link --overwrite --force node@22
  node -v   # → v22.x
  ```

- **Option B: nvm** (if you switch Node versions between projects)

  ```bash
  brew install nvm
  mkdir -p ~/.nvm
  echo 'export NVM_DIR="$HOME/.nvm"; . "$(brew --prefix nvm)/nvm.sh"' >> ~/.zprofile
  source ~/.zprofile
  nvm install 22 && nvm use 22   # inside the repo, `nvm use` reads .nvmrc
  ```

### 5. pnpm (through Corepack)

The repo pins **pnpm 10.28.0** in `package.json`, and Corepack (included with Node) uses that version automatically.

Run pnpm through Corepack. This needs no admin rights:

```bash
corepack pnpm -v   # first time: answer Y to download pnpm 10.28.0
```

If you'd rather type plain `pnpm`, enable Corepack into a folder you own:

```bash
mkdir -p ~/.local/bin
corepack enable --install-directory ~/.local/bin
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zprofile
source ~/.zprofile
pnpm -v   # → 10.28.0
```

> Don't use plain `corepack enable` if Node was installed with the nodejs.org installer. It tries to write to `/usr/local/bin` and fails with `EACCES: permission denied, symlink ... '/usr/local/bin/pnpm'`. Use one of the two ways above instead.

## Run the app on the iOS Simulator

```bash
mkdir -p ~/Developer && cd ~/Developer
git clone https://github.com/syndeeann/monarflow-planner.git
cd monarflow-planner
corepack pnpm install
corepack pnpm --filter mobile ios
```

What happens:

1. Expo generates the native iOS project in `apps/mobile/ios/`. It's generated, never committed.
2. CocoaPods installs the native libraries.
3. Xcode compiles the app. **The first build takes 5–15 minutes**; later builds take about a minute.
4. The Simulator opens, installs **MonarFlow Planner** and shows the home screen.
5. Metro (the JavaScript server) keeps running in Terminal. Leave it open while you test.

To pick another simulated iPhone, run `corepack pnpm --filter mobile ios --device` and choose from the list.

### Check that live reload works

1. With the app open in the Simulator, edit `apps/mobile/App.tsx` and change the text *"Your income, debts and savings plan will live here."*
2. Save. The Simulator updates within a second or two, without rebuilding.

You only need to rebuild (run the `ios` command again) after adding a native package or changing `app.json`.

### Check the minimum iOS version

1. Open `apps/mobile/ios/MonarFlowPlanner.xcworkspace` in Xcode. Open the **.xcworkspace**, not the .xcodeproj.
2. Select the **MonarFlowPlanner** project in the left sidebar, then the **MonarFlowPlanner** target → **General**.
3. **Minimum Deployments → iOS** shows **16.4**.

## Run the app on a real iPhone

1. Connect the iPhone with a cable. On the phone, tap **Trust This Computer** and enter the passcode.
2. Turn on **Developer Mode**: *Settings → Privacy & Security → Developer Mode → On*. The phone restarts; confirm after it does.
3. Set a signing team. This is needed once per Mac:
   1. Open `apps/mobile/ios/MonarFlowPlanner.xcworkspace` in Xcode.
   2. Select the **MonarFlowPlanner** target → **Signing & Capabilities**.
   3. Tick **Automatically manage signing** and choose your **Team**. A free Apple ID works for your own phone. Add it in *Xcode → Settings → Accounts*.
4. Run:

   ```bash
   corepack pnpm --filter mobile ios --device
   ```

   Pick your iPhone from the list.
5. With a free Apple ID, the first launch is blocked until you trust the developer. Go to *Settings → General → VPN & Device Management → your Apple ID → Trust*.

> Apps signed with a free Apple ID stop opening after 7 days; just run the command again. Builds signed by the paid Apple Developer account (used for the release installers) don't have this limit.

## Without a Mac: EAS cloud build

`apps/mobile/eas.json` has build profiles for Expo's cloud build service:

| Profile | Produces |
| --- | --- |
| `development-simulator` | A Simulator build (`.app`), no Apple account needed |
| `development` | A development build for registered iPhones |
| `preview` | Installers for testers (iOS ad hoc, Android APK) |
| `production` | Store builds |

You need a free Expo account, plus a paid Apple Developer account for iPhone builds:

```bash
corepack pnpm dlx eas-cli login
cd apps/mobile
corepack pnpm dlx eas-cli build -p ios --profile development-simulator
```

EAS creates and stores the signing certificates and provisioning profiles. On the first iPhone build it can register the bundle ID `com.monarflow.planner` in the Apple Developer account for you.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `zsh: command not found: pod` or `watchman` | Install them: `brew install cocoapods watchman` (step 3). |
| `zsh: command not found: brew` | Install Homebrew, then run the `brew shellenv` lines (step 2). |
| `EACCES: permission denied, symlink ... /usr/local/bin/pnpm` | Use `corepack pnpm ...` or enable Corepack into `~/.local/bin` (step 5). |
| `xcode-select: error: tool 'xcodebuild' requires Xcode` | Run `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`. |
| `No simulator runtime` / no iPhones listed | Xcode → Settings → Components → download the iOS Simulator. |
| Pod install errors after pulling new code | Rebuild the native folder: `cd apps/mobile && npx expo prebuild -p ios --clean`, then run the `ios` command again. |
| Simulator shows a red error screen | Read the message, check Metro's output in Terminal, then press `r` in Terminal to reload. |
| `Signing for "MonarFlowPlanner" requires a development team` | Set the team in Xcode → target → Signing & Capabilities. |
| iPhone not listed | Unlock it, re-plug the cable, tap *Trust*, and check Developer Mode is on. |
| Build is very slow or the disk is full | Free space and clear old builds: `rm -rf ~/Library/Developer/Xcode/DerivedData`. |
