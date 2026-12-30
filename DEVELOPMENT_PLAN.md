# Momentus — Development Plan

Baseline: Design Specification v1.1 | Initial release: single-user, mobile-first PWA
Last updated: 2026-12-30

This is the canonical development backlog. Update it alongside development commits. The repository was renamed from MyPersonalPT to Momentus; review existing functionality before replacing it and preserve access to existing workout data via backup/migration. This document contains no personal workout or wellbeing records.

## Progress

**39/83 tasks verified complete; 44 outstanding.** Eight future features are deferred. Foundation build and deployment verified for application commit `fce1356d51eafd02dd1c17036ee23e85083be1fa`.

| Phase | Complete | Total | Status |
| --- | ---: | ---: | --- |
| 01 — Application foundation | 6 | 8 | Build and deployment verified; remaining work tracked |
| 02 — Exercise library | 6 | 6 | Local verification / remaining work tracked |
| 03 — Workout logging | 12 | 12 | Locally verified |
| 04 — Programme management | 8 | 11 | Fixed and sequential plans verified locally |
| 05 — History and progress | 3 | 8 | Local verification / remaining work tracked |
| 06 — Gym and equipment mapping | 0 | 12 | Pending review / development |
| 07 — AI programme generation | 0 | 7 | Pending review / development |
| 08 — Momentus planner integration | 0 | 7 | Pending review / development |
| 09 — Testing and release | 4 | 12 | Local verification / remaining work tracked |

### Tracking rules

- Keep stable task IDs. Mark a checkbox complete only when implemented and tested; include test evidence or relevant commit/PR references.
- Leave partial or blocked items unchecked and record the reason beside the task. Record local verification and deployed verification separately where applicable.
- Reconcile progress counts on each update; regression-test existing functionality.
- Audit inherited features before marking them complete. Do not remove existing user data; verify backup/restore and migration from the old app and URL.
- Do not expand scope without approval. Keep designs, test fixtures and source code free of private user records and credentials.
- No workout/rest timers or exercise notifications; prior prototype behavior that conflicts with v1.1 must be removed or adapted.
- Authentication and multi-user/cloud synchronisation are deferred; use local storage with stable user identifiers. AI keys must never be embedded in the client or committed to GitHub.
- The gym floor plans and real machine inventory are deferred inputs, not dependencies for the initial tracker.

## Development checklist

### 01. Application foundation

- [x] **MT-01-01** — Verify and configure Momentus GitHub repository — Repository identity/access and inherited code audited; Pages deploy verified.
- [x] **MT-01-02** — Establish React and TypeScript project structure
- [x] **MT-01-03** — Configure automated deployment — Both Pages deployment paths succeeded; CI checks the branch-published artifacts against a clean build.
- [ ] **MT-01-04** — Create responsive application navigation — Partial: responsive Training, Plans, Library, History and Settings navigation works; main Today/Planner/Tasks/Progress integration deferred to later phases.
- [x] **MT-01-05** — Implement light and dark modes
- [x] **MT-01-06** — Configure IndexedDB local storage
- [ ] **MT-01-07** — Enable PWA installation on mobile — Partial: manifest, icons, app-relative service worker and offline shell tested at /Momentus/ in Chromium; physical iPhone install not verified.
- [x] **MT-01-08** — Establish database structure for future multi-user support

### 02. Exercise library

- [x] **MT-02-01** — Populate standard exercise library
- [x] **MT-02-02** — Implement seven exercise categories
- [x] **MT-02-03** — Support exercises across multiple categories
- [x] **MT-02-04** — Implement exercise search and filtering
- [x] **MT-02-05** — Create and edit custom exercises
- [x] **MT-02-06** — Support basic cardio and rehabilitation exercises

### 03. Workout logging

- [x] **MT-03-01** — Create free workout logging interface
- [x] **MT-03-02** — Support retrospective workout logging
- [x] **MT-03-03** — Implement individual set completion
- [x] **MT-03-04** — Record weights and repetitions
- [x] **MT-03-05** — Display previous session performance
- [x] **MT-03-06** — Carry forward weight between current sets
- [x] **MT-03-07** — Add and remove sets and exercises. Local Chromium suite passed against static dist, including cancellation, confirmed removal and draft persistence after reload. Offline reload timed out under Vite preview.
- [x] **MT-03-08** — Support exercise and workout notes
- [x] **MT-03-09** — Session-only swaps within strength or cardio. Mobile Chromium verified the saved plan retains its original exercise.
- [x] **MT-03-10** — Save and resume incomplete workouts
- [x] **MT-03-11** — Edit completed workouts
- [x] **MT-03-12** — Duplicate previous workout structure

### 04. Programme management

Local schedule tests cover all three templates, skipped training days, rotation wraparound and fixed schedules. The offline browser test creates a full body plan and checks the next session after saving and reloading.

Local verification with tests/plans.test.ts and tests/browser.mjs against static dist covered two weekly sessions, fixed and ranged reps, multiple active plans, edits, archive, reactivation, offline logging and backup replacement. Deployment pending.

- [x] **MT-04-01** — Create manual programme builder
- [x] **MT-04-02** — Create predefined training split templates
- [x] **MT-04-03** — Configure weekly training frequency by adding or removing weekly sessions
- [ ] **MT-04-04** — Configure available and excluded weekdays
- [x] **MT-04-05** — Support fixed and sequential scheduling
- [x] **MT-04-06** — Support fixed repetitions and repetition ranges
- [x] **MT-04-07** — Implement multiple active programmes
- [ ] **MT-04-08** — Support optional supersets
- [x] **MT-04-09** — Automatically reschedule missed workouts in sequential plans. Fixed plans retain their weekdays.
- [ ] **MT-04-10** — Implement scheduling warnings and conflict resolution
- [x] **MT-04-11** — Edit and archive programmes

### 05. History and progress

- [x] **MT-05-01** — Create workout history interface
- [ ] **MT-05-02** — Create individual exercise history — Partial: searchable workout/exercise history; dedicated exercise history page and charts pending.
- [ ] **MT-05-03** — Implement maximum weight bar charts
- [ ] **MT-05-04** — Implement total training volume bar charts
- [ ] **MT-05-05** — Create body weight logging
- [ ] **MT-05-06** — Implement body weight chart and optional target
- [x] **MT-05-07** — Implement CSV exports
- [x] **MT-05-08** — Implement full backup and restore

### 06. Gym and equipment mapping

- [ ] **MT-06-01** — Create multiple gym management
- [ ] **MT-06-02** — Support unmapped and visiting gyms
- [ ] **MT-06-03** — Create gym room management
- [ ] **MT-06-04** — Build irregular room layout editor
- [ ] **MT-06-05** — Support walls, doors and pillars
- [ ] **MT-06-06** — Create individual equipment catalogue
- [ ] **MT-06-07** — Implement equipment positioning and rotation
- [ ] **MT-06-08** — Support machine selection from room maps
- [ ] **MT-06-09** — Maintain independent machine histories
- [ ] **MT-06-10** — Preserve machine history when equipment moves
- [ ] **MT-06-11** — Support personal machine settings
- [ ] **MT-06-12** — Optimise layout editing for mobile and desktop

### 07. AI programme generation

- [ ] **MT-07-01** — Select AI provider and establish costs
- [ ] **MT-07-02** — Configure secure server-side AI integration
- [ ] **MT-07-03** — Generate programmes from user preferences
- [ ] **MT-07-04** — Consider training availability and preferred splits
- [ ] **MT-07-05** — Optionally consider selected gym equipment
- [ ] **MT-07-06** — Validate generated programmes
- [ ] **MT-07-07** — Allow editing before saving

### 08. Momentus planner integration

- [ ] **MT-08-01** — Create integrated training calendar
- [ ] **MT-08-02** — Display scheduled workouts on Today screen
- [ ] **MT-08-03** — Support automatic workout task creation
- [ ] **MT-08-04** — Support manual workout task creation
- [ ] **MT-08-05** — Complete linked tasks when workouts are saved
- [ ] **MT-08-06** — Synchronise rescheduled workouts with planner
- [ ] **MT-08-07** — Integrate with nightly planning workflow

### 09. Testing and release

- [x] **MT-09-01** — Test offline workout logging
- [x] **MT-09-02** — Test local data persistence
- [x] **MT-09-03** — Test backup and restore
- [ ] **MT-09-04** — Validate workout and programme calculations — Partial: workout set/previous/duplicate/migration model tests pass; programme calculations pending.
- [ ] **MT-09-05** — Test scheduling and rescheduling scenarios
- [ ] **MT-09-06** — Test gym editor and equipment history
- [ ] **MT-09-07** — Test mobile and desktop layouts — Partial: 390px mobile browser end-to-end tested; Training home visually inspected at 390px and 1280px, no horizontal overflow. Full desktop screen validation pending.
- [x] **MT-09-08** — Test light and dark modes
- [ ] **MT-09-09** — Review privacy and security
- [ ] **MT-09-10** — Complete end-to-end acceptance testing
- [ ] **MT-09-11** — Deploy initial usable release
- [ ] **MT-09-12** — Update README.md after development is complete: document actual features, Momentus branding and URL, setup, deployment, privacy, backups, known limitations and deferred features; verify documentation against released app

## Milestones

| Milestone | Phases | Deliverable |
| --- | --- | --- |
| M1 | 1–3 | Usable personal workout tracker |
| M2 | 4–5 | Programme management and progress tracking |
| M3 | 6 | Interactive gym mapping and machine-specific tracking |
| M4 | 7 | Optional AI-assisted programme creation |
| M5 | 8 | Momentus planner integration |
| M6 | 9 | Tested initial release and accurate README |

## Deferred features

- **MT-F01** — Google authentication (Deferred)
- **MT-F02** — User invitations (Deferred)
- **MT-F03** — Multi-user permissions (Deferred)
- **MT-F04** — Private cloud database (Deferred)
- **MT-F05** — Cross-device synchronisation (Deferred)
- **MT-F06** — Synchronisation conflict resolution (Deferred)
- **MT-F07** — Shared gym layouts (Deferred)
- **MT-F08** — Sharing custom exercises (Deferred)

## Key acceptance notes

- Exercise library: Chest, Shoulders, Back, Arms, Legs, Core and Cardio; name only; multiple categories per exercise.
- Logging: planned, free, at mapped or unmapped gyms, and retrospective; previous session values reference-only; current set weight carry-forward; individual completed sets, optional notes, partial saves, editable history. Duplicate structure only. Kilograms only.
- Programmes: fixed or range targets, weekday inclusions/exclusions and training frequency, fixed or sequential scheduling, multiple active programmes, optional supersets off by default, session-only substitutions, missed workouts move to next available day; warn about overlapping programmes and ask user to resolve rescheduling clashes.
- Gym maps: optional irregular rooms, names/icons (no photos), equipment selection and permanent machine IDs; moving equipment preserves history.
- History: maximum weight and total volume toggle by exercise/machine; simple body weight chart with optional target; CSV and restorable backup.
- Planner: manual or automatic scheduled workout tasks and completion link; nightly planning integration mechanism to be validated.
- Offline: preserve drafts and complete records through app closure; local-only initially; full secure cross-device sync deferred.
- Appearance: follow system light/dark settings; responsive mobile and desktop, including gym editor.
- Future multi-user design: owner-only invitations, private programmes/planners/history, shared gym editing with granted permissions, custom exercises private by default with opt-in sharing.

## Change log

- 2026-12-30 — Renamed repository verified. Initial backlog recorded; added final README update task at user request. No application changes made.

- 2026-12-30 — Foundation, library and core workout logging built. Local verification: five Node model tests, TypeScript/Vite production build, Chromium browser test at /Momentus/ in light/dark mode, offline reload and save, custom exercise creation/editing, past workout, set add/remove, workout notes, history edit, duplicate and backup/CSV export/restore. Local browser test initially failed due to missing system binary, then inaccessible test server; recovered using an alternate Chromium binary and same-process server. CI / live deployment and physical device installation pending. Legacy data migration retains original browser storage and preserves variable reps; paste-notes import is reviewed and unchecked by default. Existing code remains available in Git history.

- 2026-12-30 — GitHub also runs the inherited branch-based Pages deployment. Its first run served the unbuilt source entry at the live URL. To keep both deployment paths functional, Vite now builds from `web/index.html`; root `index.html`, `assets/`, manifest, icons and worker are generated publish artifacts. Run `npm run prepare:pages` and commit the regenerated root files with every frontend change. CI checks the root artifacts against a clean build. This fallback can be removed once Pages is explicitly configured for GitHub Actions only.
- 2026-12-30 — First GitHub CI compile and unit tests passed; the offline browser test exposed a final-save/reload race. Final save now waits for the IndexedDB transaction before opening history, with retryable failure and draft retention. Local browser regression passed after the fix; rerun CI via corrective commit.

- 2026-12-30 — Corrective application commit `fce1356d51eafd02dd1c17036ee23e85083be1fa`: [CI and deployment](https://github.com/Keithc5/Momentus/actions/runs/52733828883) succeeded, including clean install, model tests, production build, root artifact consistency, browser regression and Pages deployment. [Branch Pages deployment](https://github.com/Keithc5/Momentus/actions/runs/52733826994) also succeeded. Independently fetched all seven live static files (HTML, JS, CSS, two icons, manifest and worker) and verified byte-for-byte equality with the locally browser-tested production output. Direct live Chromium navigation could not be completed due to executor network/certificate limitations; no certificate checks were disabled. Physical iPhone installation remains pending. Documentation-only status commit does not change deployed assets. README remains intentionally deferred to MT-09-12.
