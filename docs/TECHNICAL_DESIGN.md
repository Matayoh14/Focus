# Focus --- Technical Design

**Document:** `TECHNICAL_DESIGN.md`\
**Version:** 0.1\
**Status:** Proposed architecture\
**Date:** 3 November 2026

## 1. Purpose

This document proposes an implementation architecture for Focus. It
translates the product requirements into a practical full-stack design
while identifying decisions that should be validated with a small
technical prototype.

The design favours familiar, maintainable technologies and avoids
introducing distributed-system complexity without a demonstrated need.

## 2. Architecture decisions

### 2.1 Proposed stack

  -----------------------------------------------------------------------
  Area                    Proposed technology     Rationale
  ----------------------- ----------------------- -----------------------
  Frontend                React + TypeScript      Mature component
                                                  ecosystem and strong
                                                  typing

  Build tooling           Vite                    Lightweight development
                                                  and production build
                                                  workflow

  Styling                 Tailwind CSS            Consistent, responsive
                                                  UI development

  API state               TanStack Query          Server-state fetching,
                                                  caching, and
                                                  invalidation

  Client state            Zustand or React state  Small, focused runtime
                                                  state store

  Backend                 Java + Spring Boot      Strong fit with
                                                  existing Java
                                                  experience

  API                     REST over HTTPS         Straightforward
                                                  client/server
                                                  synchronisation

  Persistence             PostgreSQL              Relational data and
                                                  transaction support

  ORM                     Spring Data JPA /       Standard persistence
                          Hibernate               integration

  Authentication          Spring Security         Established
                                                  authentication and
                                                  authorisation framework

  API contract            OpenAPI                 Discoverable API
                                                  documentation

  Local audio             IndexedDB               Browser-managed binary
                                                  storage

  PWA                     Web App Manifest +      Installation and
                          Service Worker          app-shell caching

  Backend tests           JUnit + Mockito +       Unit and integration
                          Spring integration      coverage
                          tests                   

  Frontend tests          Vitest + React Testing  Component and logic
                          Library                 tests

  End-to-end tests        Playwright (proposed)   Browser workflow
                                                  coverage

  Packaging               Docker + Docker Compose Reproducible local
                                                  environment

  CI                      GitHub Actions          Automated build and
                                                  test pipeline
  -----------------------------------------------------------------------

Pin compatible versions when creating the project. Do not assume a
framework major version is compatible with the selected Java runtime
without checking its published requirements.

### 2.2 High-level architecture

``` mermaid
flowchart TB
    Browser["Browser / Installed PWA"]
    UI["React + TypeScript UI"]
    Runtime["Client runtime state\nTimer engine / Player"]
    IDB[("IndexedDB\nLocal audio assets")]
    SW["Service worker\nApp shell and static cache"]
    API["Spring Boot REST API"]
    Auth["Spring Security"]
    Domain["Application services"]
    DB[("PostgreSQL")]

    Browser --> UI
    UI <--> Runtime
    Runtime <--> IDB
    Browser <--> SW
    UI <-->|HTTPS / JSON| API
    API --> Auth
    Auth --> Domain
    Domain <--> DB
```

The backend is the source of truth for account-backed data. The browser
owns device-specific audio assets and ephemeral runtime state.

### 2.3 Architectural boundaries

Separate data into three categories:

**Server-owned data** - User account. - Tasks. - Timer definitions. -
Routine definitions and stages. - Playlist metadata and ordering, if
server-backed. - Focus session records and historical snapshots.

**Device-owned data** - Imported audio binaries. - Local IndexedDB
records. - Device-specific mapping from a logical playlist track to a
local audio asset. - Browser file handles, if a future implementation
uses the File System Access API.

**Runtime state** - Currently displayed screen. - Active timer
presentation state. - Current audio element and playback position. -
Temporary form state. - Pending unsaved UI changes.

Do not treat client runtime state as durable session history.

## 3. Frontend design

### 3.1 Suggested feature structure

``` text
frontend/
  src/
    app/
      routes/
      providers/
      layouts/
    features/
      auth/
      dashboard/
      timers/
      routines/
      tasks/
      music/
      focus-sessions/
      statistics/
      settings/
    components/
      ui/
      navigation/
      player/
    services/
      api-client.ts
      auth-client.ts
    state/
      focus-runtime-store.ts
      player-store.ts
    storage/
      audio-db.ts
      audio-repository.ts
    hooks/
    types/
    test/
```

Organise by feature rather than placing all components, hooks, and API
calls into large global folders. Shared UI primitives belong in
`components/ui`; domain-specific components should remain within their
feature.

### 3.2 API state versus local state

Use TanStack Query (or an equivalent) for data owned by the server: -
Fetching and caching tasks, timers, routines, playlists, and sessions. -
Mutations and cache invalidation. - Loading, error, and stale-data
states.

Use local state or a small store for runtime concerns: - Active timer
display and controls. - Current player state. - Current route-level UI
state.

Avoid maintaining independent, conflicting copies of server-owned
entities in multiple stores.

### 3.3 Timer engine

The timer must be deadline-based, not tick-count-based.

For a running timer:

``` text
remainingMs = max(0, deadlineAt - currentTime)
```

When starting or resuming: - Set `deadlineAt` using the current time
plus the remaining duration. - Persist the timer execution state
locally. - Update the display periodically for presentation only.

When pausing: - Calculate remaining time from the deadline. - Store the
remaining duration. - Clear the running deadline.

When resuming: - Create a new deadline from the current time and saved
remaining duration.

The UI may update once per second, but missed interval callbacks must
not affect the underlying calculation.

Use a single timer engine/state machine to manage transitions. Avoid
embedding independent timer logic in multiple React components.

### 3.4 Timer execution state machine

Suggested states:

``` mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Running: Start
    Running --> Paused: Pause
    Paused --> Running: Resume
    Running --> WaitingForConfirmation: Stage ends / manual mode
    WaitingForConfirmation --> Running: Start next stage
    Running --> Completed: Final stage ends
    WaitingForConfirmation --> Completed: Finish routine
    Running --> EndedEarly: End session
    Paused --> EndedEarly: End session
    Running --> Cancelled: Cancel
    Completed --> [*]
    EndedEarly --> [*]
    Cancelled --> [*]
```

This is a conceptual state model. Implementation should distinguish a
standalone timer from a routine and represent stage state separately.

### 3.5 Routine execution

A routine consists of an ordered list of stage snapshots for the active
execution.

Recommended runtime fields: - Routine execution ID. - Current stage
index. - Current stage state. - Current stage deadline or remaining
duration. - Overall execution start time. - Transition mode resolved for
the current stage. - Per-stage actual start/end times and outcome.

A stage's transition setting controls what happens after that stage: -
`AUTOMATIC`: advance immediately. - `MANUAL`: enter a waiting state
until the user confirms.

A stage-level override takes precedence over the routine default.

Skipping a stage should close that stage with a `SKIPPED` outcome and
advance according to a documented rule. Recommended initial behaviour:
skip immediately to the next stage, without waiting for the skipped
stage's transition setting. The next stage then starts according to its
own execution rules.

### 3.6 Recovery after refresh or restart

Persist a minimal active execution snapshot in browser storage: -
Session/execution identifier. - Timer or routine type. - Current stage
index. - Execution state. - Deadline or remaining time. - Last updated
timestamp.

The server should also receive durable session lifecycle updates. On
application startup, reconcile local runtime state with the server
record.

Do not rely on a service worker to run a continuous timer. Service
workers are event-driven and may be terminated by the browser.
Notifications are best-effort and subject to browser/OS permission and
scheduling limitations.

If the application was closed while a timer was running, calculate
elapsed time from timestamps when it reopens and present a recovery
decision if the outcome is ambiguous. Define this behaviour in an
integration test.

## 4. Music architecture

### 4.1 Storage model

Store audio binary data in IndexedDB, not PostgreSQL and not
localStorage.

A local audio record may contain: - Local asset ID. - Blob or other
supported binary representation. - File name. - MIME type. - File
size. - Import timestamp. - Extracted metadata, where available. -
Optional content hash for matching/re-import assistance.

The server may store logical track metadata: - Track ID. - Title. -
Artist. - Album. - Duration. - Optional artwork metadata or locally
stored artwork reference. - Playlist membership and ordering.

The browser maintains a mapping from server track ID to local asset ID.
This mapping is device-specific.

### 4.2 Import and playback flow

1.  User selects one or more files through a file input.
2.  Frontend validates file size/type and attempts metadata extraction.
3.  Frontend stores the binary in IndexedDB.
4.  Frontend creates or updates logical track metadata through the API
    if the account-backed library is enabled.
5.  Playback repository resolves a logical track to a local asset.
6.  The player creates an object URL from the local Blob and assigns it
    to an HTML audio element.
7.  On track change or disposal, revoke object URLs when no longer
    needed.

Do not persist object URLs; they are temporary references.

### 4.3 Player design

Use a single persistent player service/provider and a single audio
element. Screen navigation should not recreate the audio element.

Consider: - Track queue and current index. - Playback state. - Volume
and seek position. - Shuffle and repeat modes. - Media errors and
missing assets. - Browser media-session integration where supported. -
Audio cleanup and object URL lifecycle.

Autoplay restrictions mean playback should normally begin in response to
an explicit user gesture. A playlist starting with a focus session
should be triggered by the user's Start action, not an unrelated
background event.

### 4.4 Storage limitations

IndexedDB quota and eviction policies vary by browser and device. The
application should: - Handle quota exceptions. - Display imported file
sizes and estimated local usage where supported. - Explain that clearing
browser data may remove imported audio. - Offer a way to remove local
assets. - Avoid promising permanent storage. - Consider requesting
persistent storage where supported, without assuming the request will be
granted.

The File System Access API may be evaluated later as an alternative
import/linking mode. It should not be required for the initial
cross-browser experience.

## 5. Backend design

### 5.1 Suggested package structure

``` text
backend/
  src/main/java/.../
    config/
    security/
    auth/
    user/
    task/
    timer/
    routine/
    playlist/
    track/
    focus/
    statistics/
    common/
      exception/
      validation/
      api/
```

Keep controllers thin. Controllers should handle HTTP concerns, services
should implement business rules, and repositories should handle
persistence.

### 5.2 API conventions

-   Prefix endpoints with `/api/v1`.
-   Use JSON request and response bodies.
-   Use UUID resource identifiers.
-   Use appropriate HTTP status codes.
-   Validate incoming payloads.
-   Return consistent error bodies.
-   Apply authenticated-user scoping in service/repository queries.
-   Document endpoints with OpenAPI.

Example error shape:

``` json
{
  "timestamp": "2026-11-03T12:00:00Z",
  "status": 409,
  "code": "VERSION_CONFLICT",
  "message": "The resource has changed since it was retrieved.",
  "path": "/api/v1/tasks/..."
}
```

Do not expose stack traces, SQL details, or sensitive implementation
information in API errors.

### 5.3 Proposed REST endpoints

**Authentication**

``` http
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Exact login/session mechanics should be selected during implementation.
For a same-origin PWA, secure, HttpOnly, SameSite cookies are worth
evaluating. If using cookies, implement CSRF protection and appropriate
CORS settings. Never store long-lived sensitive credentials in
localStorage.

**Tasks**

``` http
GET    /api/v1/tasks
POST   /api/v1/tasks
GET    /api/v1/tasks/{taskId}
PUT    /api/v1/tasks/{taskId}
DELETE /api/v1/tasks/{taskId}
```

**Timers**

``` http
GET    /api/v1/timers
POST   /api/v1/timers
GET    /api/v1/timers/{timerId}
PUT    /api/v1/timers/{timerId}
DELETE /api/v1/timers/{timerId}
```

**Routines**

``` http
GET    /api/v1/routines
POST   /api/v1/routines
GET    /api/v1/routines/{routineId}
PUT    /api/v1/routines/{routineId}
DELETE /api/v1/routines/{routineId}
```

Routine stages can be included in the routine representation and
replaced transactionally when the routine is updated. A separate stage
endpoint is not required initially.

**Playlists and logical tracks**

``` http
GET    /api/v1/playlists
POST   /api/v1/playlists
GET    /api/v1/playlists/{playlistId}
PUT    /api/v1/playlists/{playlistId}
DELETE /api/v1/playlists/{playlistId}

GET    /api/v1/tracks
POST   /api/v1/tracks
PUT    /api/v1/tracks/{trackId}
DELETE /api/v1/tracks/{trackId}
```

These endpoints manage metadata only. They do not upload audio binaries.

**Focus sessions**

``` http
GET  /api/v1/focus-sessions
POST /api/v1/focus-sessions
GET  /api/v1/focus-sessions/{sessionId}
POST /api/v1/focus-sessions/{sessionId}/pause
POST /api/v1/focus-sessions/{sessionId}/resume
POST /api/v1/focus-sessions/{sessionId}/end
```

The end request may include status, reason, and optional notes. Validate
allowed state transitions server-side. Consider a dedicated stage-event
payload or nested stage records for routine sessions.

**Statistics**

``` http
GET /api/v1/statistics/summary?from=YYYY-MM-DD&to=YYYY-MM-DD
GET /api/v1/statistics/tasks/{taskId}
```

Endpoint details and pagination conventions should be finalised
alongside DTOs and API tests.

## 6. Proposed database model

Use UUID primary keys, UTC timestamps for instants, database
constraints, and explicit ownership relationships.

### 6.1 Core entities

**users** - `id` UUID PK - `email` unique, not null - `password_hash`
not null - `created_at` - `updated_at`

**tasks** - `id` UUID PK - `user_id` UUID FK → users - `title` not
null - `description` nullable - `priority` enum: LOW, MEDIUM, HIGH -
`status` enum: PENDING, COMPLETED - `due_date` nullable (date) -
`created_at` - `updated_at` - `version` integer for optimistic locking

**timers** - `id` UUID PK - `user_id` UUID FK → users - `name` not
null - `duration_seconds` positive integer - `default_playlist_id`
nullable FK → playlists, if playlist association is implemented -
`created_at` - `updated_at` - `version`

**routines** - `id` UUID PK - `user_id` UUID FK → users - `name` not
null - `default_transition_mode` enum: AUTOMATIC, MANUAL -
`created_at` - `updated_at` - `version`

**routine_stages** - `id` UUID PK - `routine_id` UUID FK → routines -
`position` integer not null - `name` not null - `duration_seconds`
positive integer - `transition_override` nullable enum: AUTOMATIC,
MANUAL - `playlist_id` nullable FK → playlists - Unique constraint on
`(routine_id, position)`

**playlists** - `id` UUID PK - `user_id` UUID FK → users - `name` not
null - `created_at` - `updated_at` - `version`

**tracks** - `id` UUID PK - `user_id` UUID FK → users - `title` nullable
or not null according to metadata extraction fallback - `artist`
nullable - `album` nullable - `duration_seconds` nullable -
`created_at` - `updated_at`

**playlist_tracks** - `playlist_id` UUID FK → playlists - `track_id`
UUID FK → tracks - `position` integer not null - Composite primary key
`(playlist_id, track_id)` - Unique constraint on
`(playlist_id, position)`

**focus_sessions** - `id` UUID PK - `user_id` UUID FK → users -
`task_id` nullable FK → tasks - `source_type` enum: TIMER, ROUTINE -
`source_id` UUID (polymorphic reference; validate ownership and
existence in service layer) - `status` enum: ACTIVE, PAUSED, COMPLETED,
ENDED_EARLY, CANCELLED - `outcome_reason` nullable enum:
EXTERNAL_INTERRUPTION, TASK_COMPLETED_EARLY, COMPLICATION, DISTRACTION,
NEEDED_BREAK, OTHER, UNSPECIFIED - `started_at` timestamp with time
zone - `ended_at` nullable timestamp with time zone -
`planned_duration_seconds` - `actual_duration_seconds` - `notes`
nullable text - `configuration_snapshot` JSONB - `created_at` -
`updated_at`

**focus_session_stages** - `id` UUID PK - `focus_session_id` UUID FK →
focus_sessions - `source_stage_id` nullable UUID (historical reference
only) - `position` integer - `name_snapshot` -
`planned_duration_seconds` - `actual_duration_seconds` - `status` enum:
PENDING, ACTIVE, COMPLETED, SKIPPED, ENDED_EARLY - `started_at` nullable
timestamp with time zone - `ended_at` nullable timestamp with time
zone - `transition_mode_snapshot` enum: AUTOMATIC, MANUAL

### 6.2 Relationship overview

``` mermaid
erDiagram
    USERS ||--o{ TASKS : owns
    USERS ||--o{ TIMERS : owns
    USERS ||--o{ ROUTINES : owns
    USERS ||--o{ PLAYLISTS : owns
    USERS ||--o{ TRACKS : owns
    USERS ||--o{ FOCUS_SESSIONS : owns
    ROUTINES ||--|{ ROUTINE_STAGES : contains
    PLAYLISTS ||--o{ PLAYLIST_TRACKS : contains
    TRACKS ||--o{ PLAYLIST_TRACKS : appears_in
    TASKS ||--o{ FOCUS_SESSIONS : associated_with
    FOCUS_SESSIONS ||--o{ FOCUS_SESSION_STAGES : records
```

A timer or routine may reference a playlist. Routine stages may override
the routine playlist.

### 6.3 Data-model notes

-   A polymorphic `source_type` + `source_id` reference is convenient
    but cannot have a conventional foreign key to two different tables.
    Validate ownership and existence in the service layer. An
    alternative is separate nullable timer/routine foreign keys with a
    database constraint requiring exactly one.
-   Use `configuration_snapshot` and stage snapshots so historical
    records remain meaningful if a timer, routine, or stage is later
    edited or deleted.
-   Decide deletion semantics carefully. Prefer soft deletion or
    `ON DELETE SET NULL` for optional task associations so historical
    sessions remain. Do not cascade-delete session history when a saved
    timer/routine is deleted.
-   Playlist associations should be added only after deciding whether
    playlist metadata is server-backed in the first release.
-   Consider `@Version` on mutable server-owned entities for optimistic
    locking.
-   Use database migrations (e.g. Flyway) rather than relying on
    automatic schema generation in deployed environments.

## 7. Synchronisation strategy

### 7.1 Initial model

Use a central server as the source of truth for account-backed data.
Devices fetch data through REST and submit mutations through REST.

Initial synchronisation does not require WebSockets or a distributed
event bus.

### 7.2 Basic multi-device behaviour

1.  Device A submits a mutation.
2.  Backend authenticates the user, validates ownership and persists the
    change.
3.  Device B fetches the relevant resource or list when
    opened/refreshed.
4.  Device B displays the latest server version.

Use TanStack Query invalidation/refetch after mutations and on
appropriate screen focus or application resume events.

### 7.3 Concurrency

Add a version field to mutable entities. Use optimistic locking to
detect stale updates. Return HTTP 409 for a version conflict and provide
a clear user-facing message.

Do not build automatic field-level merging in the initial release.

### 7.4 Deferred offline synchronisation

A later offline queue would need: - Local mutation records. -
Idempotency keys or unique operation IDs. - Retry/backoff. - Conflict
detection. - A visible pending/synced/error state. - Defined behaviour
for delete-versus-update conflicts.

Do not claim that an offline mutation is synced until the server
confirms it.

## 8. Authentication and security

-   Use Spring Security.
-   Hash passwords using a supported password-hashing algorithm such as
    Argon2id or BCrypt with appropriate parameters.
-   Prefer secure, HttpOnly, SameSite cookies for a same-origin
    deployment; configure CSRF protection if cookies authenticate
    requests.
-   Enforce ownership in backend service/repository queries, not only in
    frontend routing.
-   Validate every incoming DTO.
-   Apply sensible request size limits, especially for metadata and
    notes.
-   Do not upload audio binaries in the initial design.
-   Avoid logging passwords, tokens, or sensitive user content.
-   Use HTTPS in deployment.
-   Configure CORS narrowly if frontend and API use different origins.
-   Add rate limiting to authentication endpoints when deployment
    architecture supports it.
-   Keep secrets out of source control; use environment variables or a
    secret manager.

## 9. PWA, offline, and browser limitations

-   Cache the application shell and versioned static assets through a
    service worker.
-   Do not cache authenticated API responses indiscriminately; define a
    deliberate caching policy.
-   Use IndexedDB for local audio and selected device-local state.
-   Browser timers cannot be guaranteed to execute continuously in the
    background.
-   Service workers are event-driven and cannot be used as persistent
    timer processes.
-   Notifications require permission and may be delayed or unavailable.
-   Audio autoplay is restricted; initiate playback from a user gesture.
-   IndexedDB quota and eviction behaviour varies by browser.
-   File System Access API support is not uniform; treat it as optional
    future functionality.

## 10. Testing strategy

### Backend

-   Unit tests for timer/routine transition rules and session lifecycle.
-   Service tests for ownership and validation.
-   Repository tests for entity relationships and constraints.
-   Integration tests for authentication and API endpoints.
-   Tests for optimistic locking/version conflicts.
-   Tests for session snapshots surviving edits/deletion of source
    definitions.

### Frontend

-   Unit tests for deadline calculations and timer state transitions.
-   Component tests for timer controls, manual transition prompts, and
    early-end reason prompt.
-   Tests for IndexedDB import, retrieval, removal, and quota/error
    paths.
-   Tests for unavailable local playlist assets.
-   Accessibility checks for keyboard interaction and labels.

### End-to-end

-   Register/login.
-   Create and complete a task.
-   Create and run an individual timer.
-   Run a routine with automatic and manual transitions.
-   Skip a stage.
-   End a session early and select a reason.
-   Import audio and play a playlist.
-   Refresh during an active timer and recover state.
-   Verify account isolation.
-   Verify account data is visible after logging in on another
    browser/device.

Use a controllable clock or fake timers for deterministic timer tests.
Avoid tests that depend on real waiting.

## 11. Deployment proposal

Use Docker Compose for local development:

``` text
services:
  frontend
  backend
  postgres
```

For production, serve the frontend and API over HTTPS. A same-origin
reverse proxy simplifies cookie-based authentication and CORS
configuration.

Include: - Environment-specific configuration. - Database migrations. -
Health checks. - Structured application logs. - Database backup
guidance. - A CI workflow that runs backend tests, frontend tests,
linting, and production builds.

## 12. Technical spikes / decisions to validate

Before committing to the full implementation, build small prototypes
for:

1.  **Audio storage:** importing a reasonably large audio file into
    IndexedDB, retrieving it, and playing it across route changes.
2.  **PWA timer recovery:** running a timer, suspending/refreshing the
    page, and reconstructing state from timestamps.
3.  **Browser support:** testing target browsers for audio formats,
    notification support, storage quotas, and installation behaviour.
4.  **Authentication deployment:** verifying the chosen cookie/CSRF/CORS
    model in the intended hosting arrangement.
5.  **Session model:** validating how routine stage events and early
    termination are represented.

These spikes reduce the risk of discovering browser-specific constraints
after most of the application has been built.
