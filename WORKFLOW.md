# MonarFlow Planner — Development Workflow

Approved by Syndee on 2026-12-04. This is how every epic, story and bug is delivered.
The team is three Claude skills (in `.claude/skills/`):

| Skill | Role |
|---|---|
| `monarflow-frontend-developer` | Mobile app (React Native / Expo) |
| `monarflow-backend-developer` | Budget engine, API, AI advisor, sync, auth |
| `monarflow-qa` | Testing, bug reports, release checks |

**Syndee (owner) merges every pull request.** No skill merges its own work.

---

## 1. Release = Epic = Sprint

- One epic = one sprint = one release.
- Version per epic: Epic 01 = `1.0.0`, Epic 02 = `1.1.0`, … Epic 13 = `1.12.0`. A bug-fix-only release bumps the patch (`1.0.1`).
- Before any development on the epic, create the release branch from `master`:
  `release/1.0.0`

### "Start the sprint"

When Syndee says **"start the sprint"**, set up the next epic that isn't released yet on **both** boards (MonarFlow-Android board 2, MonarFlow-iOS board 1):

1. Close the board's previous active sprint if there is one. Unfinished items carry over.
2. Name the sprint `Sprint <n> – Epic <NN> (v<x.y.z>)`, e.g. `Sprint 1 – Epic 01 (v1.0.0)`, and set its goal to the epic's title. Reuse an empty future sprint if one exists.
3. Add **all of the epic's stories** to the sprint, plus open bugs that belong to the epic.
4. Start the sprint: 2 weeks from today unless Syndee gives other dates.
5. Check that the stories appear on each board (sprint data shows every story key in the active sprint), then notify Syndee in the chat with:
   - the sprint name, dates and goal
   - links to both boards
   - the story list with story points and total points
6. Create the release branch `release/x.y.z` and label the stories `skill-frontend` / `skill-backend` / `skill-qa`, as described below.

## 2. Assign skills to every story

Label each story in the epic with the skills it needs:

- `skill-frontend`: needs frontend work
- `skill-backend`: needs backend work
- `skill-qa`: every story

## 3. Jira projects (one codebase, two projects)

- The app is one React Native codebase that builds both Android and iOS.
- Most stories exist twice: **MFA** (MonarFlow-Android) and **SCRUM** (MonarFlow-iOS). The work is done once.
- Put **both keys** in the branch name and PR title so both tickets show the work in their Development panel.
- Move both tickets' statuses together.
- Platform-only stories (e.g. Sign in with Apple, Play closed testing) use only their own key.

## 4. Branch naming

```
feature/<KEY>[-<KEY>]-<frontend|backend>-short-description   ← stories
bugfix/<KEY>[-<KEY>]-<frontend|backend>-short-description    ← bugs
```

Examples:

```
feature/SCRUM-26-MFA-22-frontend-add-loan
feature/SCRUM-38-MFA-34-backend-budget-waterfall
bugfix/MFA-80-backend-interest-rounding
```

Rules:

- Jira keys must be **uppercase with a hyphen** (`SCRUM-26`, not `scrum26`). Otherwise Jira won't link the branch or PR.
- The description is lowercase and hyphen-separated.
- **Branch only when you are about to start coding**, from the **latest** release branch (`git pull` first). That way you have every change Syndee has merged.
- PRs always target the release branch (e.g. `release/1.0.0`), never `master`.
- PR title starts with the key(s): `SCRUM-26 MFA-22 Add, edit and delete a loan (frontend)`.

## 5. Story flow

```
To Do
  → Frontend Development   (frontend dev starts; branch created)
      PR opened → Syndee notified → Syndee merges
  → Backend Development    (backend dev branches from updated release branch)
      PR opened → Syndee notified → Syndee merges
  → QA Testing             (backend dev moves it after the merge)
      bugs? → bug flow (section 6) → retest
  → For Release            (QA moves it when all bugs are fixed and no new ones appear)
```

- **Prerequisites:** if one side depends on the other (e.g. backend budget engine before the frontend Plan screen), the prerequisite side goes first:
  - it finishes, opens its PR and waits for Syndee's merge
  - then the other side branches and starts
  - the status follows whoever is working
- **One-sided stories:** a story that needs only frontend or only backend skips the other development status. The last developer to have code merged moves it to QA Testing.
- **Work order:** one story at a time, top to bottom in the epic, until the last story.

## 6. Bugs (QA)

When a test fails, QA creates a Jira **Bug** in the same project as the story, linked to the story, with:

- **Status:** Backlog
- **Label:** `frontend` or `backend` (whichever side has the defect)
- **Priority:** Critical if the bug blocks QA from finishing the story; otherwise High, Medium or Low (see the QA skill)
- **Description:** steps to reproduce, expected vs actual (with numbers), build, device/OS, evidence

Bugs follow the same cycle as stories:

1. A `bugfix/` branch from the latest release branch.
2. Status Frontend or Backend Development.
3. A PR to the release branch, Syndee notified, Syndee merges.
4. QA Testing.
5. For Release.

When all of a story's bugs are fixed and no new bugs appear, QA moves the story to **For Release**.

## 7. Notifications to Syndee (in the Claude chat)

Every time something needs merging or review, post in the chat:

```
Ready to merge: <KEYS> – <story title> (<frontend|backend|bugfix>)
- PR: <link>
- Jira: <link per key>
- Into: release/x.y.z
- Features in this PR:
  - <feature>
  - <feature>
- Next after merge: <what happens next>
```

## 8. End of epic: Final Review

When every story in the epic is in **For Release**:

1. Build the test apps from the release branch (no public store release):
   - **Android:** APK installer (EAS `preview` profile).
   - **iOS:** TestFlight **internal testing** build (EAS `production` profile, then `eas submit -p ios`), installed on Syndee's iPhone from the TestFlight app. An ad hoc `preview` build for a registered iPhone is the fallback if TestFlight processing is delayed.
2. Create a **Final Review** ticket assigned to Syndee containing:
   - the Android installer link and the TestFlight build number
   - the epic's stories and resolved bugs
   - end-to-end steps to test the whole epic
3. Notify Syndee in the chat with the Final Review link, the APK link, the TestFlight build and the full feature list.

## 9. Release

When Syndee moves the Final Review ticket to **For Release** (approval of the whole release):

1. Open a PR `release/x.y.z` → `master` and notify Syndee with the PR link, Jira link and features. **Syndee merges it.**
2. After the merge, tag `vx.y.z` and publish a GitHub Release named **MonarFlow Planner vx.y.z** with the Android APK attached and the iOS TestFlight build number in the notes.
3. Start the next epic with a new release branch.

## 10. Jira statuses

| Status | Who moves it there | When |
|---|---|---|
| Frontend Development | Frontend dev | Starting frontend work |
| Backend Development | Backend dev | Starting backend work (after the frontend merge, unless backend goes first) |
| QA Testing | Last developer | After their PR is merged |
| For Release | QA | All acceptance criteria pass and no open bugs |
| For Release (Final Review ticket) | Syndee | Release approved |
