# Focus --- Development Roadmap

**Document:** `DEVELOPMENT_ROADMAP.md`\
**Version:** 0.1\
**Status:** Proposed implementation plan\
**Date:** 3 November 2026

## 1. Purpose

This roadmap breaks the Focus project into achievable milestones. Each
milestone should produce a testable increment and leave the application
in a working state.

The sequence is designed to reduce technical risk early, particularly
around browser audio storage, timer recovery, and account-backed
persistence.

## 2. Delivery principles

-   Build a thin end-to-end slice before expanding each module.
-   Validate browser-specific assumptions early.
-   Keep the main branch buildable.
-   Write tests alongside domain logic rather than postponing all
    testing.
-   Prefer small, reviewable pull requests or commits.
-   Keep product scope focused on timers, local music, and lightweight
    tasks.
-   Treat offline editing as a later enhancement, not a prerequisite for
    initial synchronisation.

## 3. Milestone overview

  -----------------------------------------------------------------------
  Milestone                           Outcome
  ----------------------------------- -----------------------------------
  M0 --- Discovery and technical      Risky browser assumptions tested
  spikes                              

  M1 --- Project foundation           Frontend, backend, database, CI
                                      running

  M2 --- Accounts and task management Authenticated users and persisted
                                      TODOs

  M3 --- Timer engine                 Reliable individual timers

  M4 --- Timer routines               Multi-stage routines and
                                      transitions

  M5 --- Local music                  IndexedDB library and player

  M6 --- Integrated focus sessions    Tasks, timers, routines, and music
                                      connected

  M7 --- History and statistics       Session records and reporting

  M8 --- PWA and multi-device polish  Installability, caching,
                                      cross-device verification

  M9 --- Portfolio release            Documentation, deployment, demo,
                                      and quality pass
  -----------------------------------------------------------------------

## 4. Detailed milestones

## M0 --- Discovery and technical spikes

**Goal:** Resolve the highest-risk technical unknowns before substantial
implementation.

Tasks: - \[ \] Confirm target browsers and minimum supported versions. -
\[ \] Prototype audio import into IndexedDB. - \[ \] Prototype playback
from IndexedDB using an HTML audio element. - \[ \] Verify playback
continues across frontend route changes. - \[ \] Test audio formats and
unsupported-format handling. - \[ \] Prototype deadline-based timer
recovery after refresh. - \[ \] Test PWA installability and app-shell
caching. - \[ \] Evaluate notification support and limitations. - \[ \]
Choose authentication cookie/session approach. - \[ \] Record decisions
and limitations in the technical design.

Exit criteria: - A local audio file can be imported, stored, retrieved,
and played in a supported browser. - A timer can recover its correct
remaining time after refresh. - A target browser support matrix is
documented. - Major browser constraints are understood.

## M1 --- Project foundation

**Goal:** Establish a reproducible full-stack development environment.

Tasks: - \[ \] Create repository structure. - \[ \] Initialise React +
TypeScript frontend. - \[ \] Initialise Spring Boot backend. - \[ \]
Configure PostgreSQL. - \[ \] Add Docker Compose for local
development. - \[ \] Configure environment variables and local
profiles. - \[ \] Add database migration tooling such as Flyway. - \[ \]
Add frontend linting, formatting, and test tooling. - \[ \] Add backend
unit and integration test tooling. - \[ \] Configure GitHub Actions for
build and test. - \[ \] Add basic application shell and navigation. - \[
\] Add health-check endpoint. - \[ \] Add OpenAPI
generation/documentation.

Exit criteria: - A developer can clone the repository and start the
stack using documented commands. - Frontend can call backend health
endpoint. - Database migrations run successfully. - CI runs the basic
build and test pipeline.

## M2 --- Authentication and lightweight tasks

**Goal:** Deliver the first authenticated, persistent feature.

Tasks: - \[ \] Implement user registration. - \[ \] Implement login and
logout. - \[ \] Implement authenticated-user endpoint. - \[ \] Configure
password hashing and security rules. - \[ \] Add account ownership to
task model. - \[ \] Create task database migration and repository. - \[
\] Implement task create/read/update/delete endpoints. - \[ \] Validate
task titles, priorities, and optional dates. - \[ \] Build task list and
task editor UI. - \[ \] Add pending/completed views. - \[ \] Add
priority and due-date sorting/filtering. - \[ \] Add frontend loading,
empty, and error states. - \[ \] Test that users cannot access each
other's tasks.

Exit criteria: - Users can register and sign in. - Users can create,
edit, complete, and delete tasks. - Tasks persist after logout and
login. - Account isolation is covered by backend tests.

## M3 --- Individual timer engine

**Goal:** Implement reliable timer execution independently of routines.

Tasks: - \[ \] Define timer domain model and validation. - \[ \]
Implement saved timer CRUD endpoints. - \[ \] Build timer library UI. -
\[ \] Build timer creation/editing UI. - \[ \] Implement deadline-based
timer engine. - \[ \] Implement start, pause, resume, reset, and end. -
\[ \] Persist active runtime snapshot locally. - \[ \] Recover timer
state after refresh. - \[ \] Define behaviour when a deadline passes
while the app is suspended. - \[ \] Add in-app completion alert. - \[ \]
Add browser notification as a permission-based enhancement. - \[ \] Add
deterministic timer unit tests using a fake clock.

Exit criteria: - Users can save and run timers. - Timer accuracy does
not depend on interval callback frequency. - Timer state recovers
correctly after refresh. - Timer lifecycle edge cases are tested.

## M4 --- Multi-stage timer routines

**Goal:** Build reusable sequences of timed stages.

Tasks: - \[ \] Define routine and routine-stage models. - \[ \] Add
routine CRUD endpoints. - \[ \] Implement transactional routine-stage
updates and ordering. - \[ \] Build routine library UI. - \[ \] Build
routine editor with add/remove/reorder stages. - \[ \] Implement routine
default transition mode. - \[ \] Implement per-stage transition
override. - \[ \] Implement automatic stage transition. - \[ \]
Implement manual waiting-for-confirmation state. - \[ \] Implement
pause/resume across stages. - \[ \] Implement skip-stage behaviour. - \[
\] Implement early routine termination. - \[ \] Display current stage
and overall progress. - \[ \] Add state-machine and integration tests.

Exit criteria: - Users can create and run multi-stage routines. -
Automatic and manual transitions both work. - Skipped stages are
represented distinctly. - Routine execution recovers sensibly after
refresh.

## M5 --- Local music library and player

**Goal:** Deliver local audio import, playlist management, and
persistent playback UI.

Tasks: - \[ \] Implement IndexedDB database and versioning. - \[ \]
Implement audio import and validation. - \[ \] Store audio blobs
locally. - \[ \] Extract available metadata. - \[ \] Build local music
library UI. - \[ \] Implement local asset lookup and playback
repository. - \[ \] Build persistent audio player component/service. -
\[ \] Implement play/pause/seek/volume/next/previous. - \[ \] Implement
playlist CRUD and ordering. - \[ \] Implement shuffle and repeat if
included in the first pass. - \[ \] Handle missing or deleted local
audio. - \[ \] Handle quota errors and asset removal. - \[ \] Test
playback across route changes. - \[ \] Document that audio is
device-local and not synced.

Exit criteria: - Users can import audio and create playlists. - Imported
audio can be played from the library. - Playback does not stop merely
because the user changes application screens. - Missing files and
storage errors are communicated clearly.

## M6 --- Integrated focus sessions

**Goal:** Connect tasks, timers/routines, and playlists through a
recorded focus session.

Tasks: - \[ \] Finalise focus-session lifecycle model. - \[ \] Implement
session creation and lifecycle endpoints. - \[ \] Snapshot timer/routine
configuration at session start. - \[ \] Record routine stage execution
events. - \[ \] Allow optional task selection before starting. - \[ \]
Associate selected playlist with session. - \[ \] Start playback from
the user's explicit Start action where configured. - \[ \] Implement
early-end reason prompt. - \[ \] Add the initial reason categories: - \[
\] External interruption - \[ \] Task completed early - \[ \]
Complication / blocker - \[ \] Lost focus / distraction - \[ \] Needed a
break - \[ \] Other - \[ \] Unspecified/dismissed - \[ \] Add optional
session notes. - \[ \] Ensure pausing does not trigger the early-end
prompt. - \[ \] Ensure completing a timer does not automatically
complete its associated task. - \[ \] Test session recovery and
duplicate event handling.

Exit criteria: - A user can select a task, start a timer/routine, and
use a playlist in one workflow. - Session records contain planned and
actual duration. - Early-end reason is optional and persisted. -
Historical snapshots remain accurate after saved timer/routine edits.

## M7 --- Session history and statistics

**Goal:** Make recorded session data useful to the user.

Tasks: - \[ \] Build session history list. - \[ \] Add session detail
view. - \[ \] Show planned versus actual duration. - \[ \] Show session
status, reason, notes, and task association. - \[ \] Implement daily
focus-time summary. - \[ \] Implement weekly focus-time summary. - \[ \]
Show completed session counts. - \[ \] Show time spent on tasks where
meaningful. - \[ \] Consider reason-category summaries as a later
enhancement. - \[ \] Test date boundaries and time-zone handling.

Exit criteria: - Users can review previous sessions. - Daily/weekly
statistics match underlying session records. - Statistics distinguish
actual elapsed time from planned duration.

## M8 --- PWA and multi-device polish

**Goal:** Improve installability, caching, and the experience across
devices.

Tasks: - \[ \] Add web app manifest and icons. - \[ \] Configure service
worker and app-shell caching. - \[ \] Add install guidance where
appropriate. - \[ \] Verify responsive layouts. - \[ \] Verify login and
account data on a second browser/device. - \[ \] Implement query
refetch/invalidation after mutations. - \[ \] Implement optimistic
locking/version conflict handling for mutable entities. - \[ \] Show a
useful conflict message when an update is stale. - \[ \] Define safe
caching rules for authenticated data. - \[ \] Test offline access to
cached shell and local audio. - \[ \] Verify that offline changes are
not falsely reported as synced.

Exit criteria: - PWA can be installed on supported target platforms. -
Account-backed data is available on a second device after
authentication. - Basic stale-update conflicts are handled. - Offline
limitations are clearly communicated.

## M9 --- Portfolio release

**Goal:** Produce a polished, demonstrable application and repository.

Tasks: - \[ \] Review accessibility and keyboard navigation. - \[ \]
Review responsive behaviour on target browsers. - \[ \] Review loading,
empty, and error states. - \[ \] Review backend validation and
security. - \[ \] Expand automated test coverage around critical
workflows. - \[ \] Add production Docker configuration. - \[ \] Deploy
frontend, backend, and database. - \[ \] Configure HTTPS and secrets. -
\[ \] Configure database backup strategy. - \[ \] Add screenshots and a
short demo video/GIF. - \[ \] Write README with project overview and
setup instructions. - \[ \] Add architecture diagram. - \[ \] Add
database ER diagram. - \[ \] Add API documentation link or generated
OpenAPI reference. - \[ \] Document known limitations and future
improvements. - \[ \] Prepare CV/portfolio project description.

Exit criteria: - Public demo or reproducible local setup is available. -
README explains the product, architecture, setup, tests, and
limitations. - Core user workflows are demonstrable. - No known critical
security or data-loss defects remain.

## 5. Suggested issue/epic structure

Create GitHub milestones or project epics using these groups:

1.  Foundation and DevOps
2.  Authentication and security
3.  Task management
4.  Timer engine
5.  Routine management
6.  Local audio and playlists
7.  Focus sessions
8.  History and statistics
9.  PWA and offline support
10. Deployment and portfolio documentation

Use issue labels such as: - `feature` - `bug` - `technical-debt` -
`testing` - `documentation` - `frontend` - `backend` -
`good-first-task` - `spike`

Keep issues small enough to complete and verify independently. Link
implementation issues to requirement IDs (for example, `FR-003.8`).

## 6. Definition of done

A feature is complete when: - Its acceptance criteria are met. - Input
validation and error states are implemented. - Relevant automated tests
pass. - Account ownership and security are considered. - Loading, empty,
and failure states are handled. - UI is keyboard-accessible and
responsive where relevant. - API documentation is updated where
applicable. - No secrets or local-only configuration are committed. -
Changes are documented when they affect setup or user behaviour.

## 7. Suggested first ten implementation issues

1.  Create repository and initial README.
2.  Add frontend and backend project skeletons.
3.  Add PostgreSQL and Docker Compose.
4.  Add CI workflow for build and tests.
5.  Add database migration tooling and health endpoint.
6.  Prototype IndexedDB audio import/playback.
7.  Prototype deadline-based timer recovery.
8.  Implement user registration and login.
9.  Implement task CRUD and account isolation.
10. Build the first dashboard and task-list workflow.

The two technical prototypes should happen early even if their
production features are scheduled later. Their purpose is to validate
important architectural assumptions before they become expensive to
change.

## 8. Future enhancements --- explicitly deferred

Potential later work: - Offline mutation queue and automatic
synchronisation. - More advanced conflict resolution. - Optional File
System Access API integration. - Additional audio metadata and artwork
support. - Keyboard shortcuts. - Custom themes. - More detailed
statistics. - Export of session history. - Calendar integration. -
Native desktop packaging through Tauri. - Additional routine templates.

Do not add these to the initial release unless a core requirement proves
impossible without them.
