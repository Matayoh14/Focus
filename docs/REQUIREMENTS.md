# Focus --- Product Requirements Specification

**Document:** `REQUIREMENTS.md`\
**Version:** 1.0\
**Status:** Initial baseline\
**Date:** 3 November 2026

## 1. Product overview

### 1.1 Purpose

Focus is a full-stack, installable Progressive Web Application (PWA)
that helps individuals organise tasks, structure focused activities, and
manage music during focus sessions.

The product combines three primary capabilities:

1.  Timer and multi-stage routine management.
2.  Local music library and playlist management.
3.  Lightweight task management.

A focus session connects these capabilities: a user can select a task,
start a timer or routine, and play an associated playlist. The
application records the session and provides a useful history.

### 1.2 Product goals

-   Make it easy to start a planned focus activity.
-   Support reusable individual timers and configurable multi-stage
    routines.
-   Provide music playback from audio files imported on the user's
    device.
-   Provide simple task organisation without becoming a full
    project-management suite.
-   Preserve task, timer, routine, and session data across devices
    through an account-backed service.
-   Provide useful historical information without turning productivity
    into a score or judgement.
-   Demonstrate sound full-stack engineering, testing, security,
    accessibility, and deployment practices.

### 1.3 Target audience

The initial target is an individual productivity enthusiast. The
application is designed as a real, usable product and a
software-development portfolio project. It is not initially intended for
teams or collaborative workspaces.

### 1.4 Product principles

-   **Focus first:** the timer workspace is the central experience.
-   **Low friction:** common actions should be quick; optional details
    should remain optional.
-   **Useful, not judgemental:** statistics describe activity and
    outcomes rather than assigning a productivity score.
-   **Local music, account-backed metadata:** audio stays on each
    device; playlist definitions can be stored centrally.
-   **Progressive complexity:** ship a useful core before adding
    advanced offline synchronisation or integrations.

## 2. Scope

### 2.1 In scope

-   User registration, authentication, and account-specific data access.
-   Individual timers.
-   Saved multi-stage timer routines.
-   Automatic and manual stage transitions.
-   Local audio import, library management, playlists, and playback.
-   Lightweight TODO management.
-   Focus sessions linking a timer/routine, optional task, and optional
    playlist.
-   Session history, outcome reasons, and optional notes.
-   Basic daily and weekly statistics.
-   Installable PWA capabilities and responsive layouts.
-   Server persistence and multi-device access for account-backed data.
-   Basic offline availability for selected cached and device-local
    features, subject to browser constraints.

### 2.2 Out of scope for the initial release

-   Team accounts, collaboration, shared tasks, or shared playlists.
-   Spotify, YouTube, or other third-party streaming integrations.
-   Cloud storage or synchronisation of audio files.
-   Advanced project management, including subtasks, task dependencies,
    Kanban boards, and Gantt charts.
-   Calendar integrations.
-   AI-generated plans or recommendations.
-   Native mobile applications.
-   Guaranteed background execution or exact-time notifications when the
    browser/OS suspends the application.
-   Full offline editing and conflict-free multi-device synchronisation
    in the first release.

## 3. Users and primary workflows

### 3.1 Primary user

An authenticated individual using the application on one or more
personal devices.

### 3.2 Core workflows

**Start a focus session** 1. Open the dashboard or timer workspace. 2.
Select a saved timer or routine. 3. Optionally select a task. 4. Confirm
or select the playlist to use. 5. Start the session. 6. Control the
timer and music from the persistent focus workspace. 7. Complete the
session or end it early.

**Create a timer routine** 1. Open the timer library. 2. Create a named
routine. 3. Add one or more stages. 4. Set each stage's name and
duration. 5. Choose the routine's default transition mode. 6. Optionally
override the transition mode for individual stages. 7. Optionally
associate playlists with the routine or individual stages. 8. Save the
routine.

**Import music and create a playlist** 1. Import supported audio files
from the current device. 2. Review imported tracks and available
metadata. 3. Create a playlist. 4. Add and order tracks. 5. Associate
the playlist with a timer, routine, or routine stage. 6. Play the
playlist during a focus session.

**Manage a task** 1. Create a task with a title. 2. Optionally add a
description, priority, and due date. 3. View, filter, or sort tasks. 4.
Associate a task with a focus session. 5. Mark the task complete when
the work is actually finished.

## 4. Functional requirements

Priority definitions: - **Must:** required for the first usable
product. - **Should:** important, but can follow the core
implementation. - **Could:** useful enhancement if time permits.

### FR-001 --- User accounts and access control

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-001.1                Users can register an   Must
                          account.                

  FR-001.2                Users can authenticate  Must
                          and sign out.           

  FR-001.3                The application         Must
                          associates              
                          account-backed data     
                          with its owner.         

  FR-001.4                The backend prevents    Must
                          users from reading or   
                          modifying another       
                          user's data.            

  FR-001.5                The application         Should
                          provides an account     
                          recovery/password reset 
                          flow, subject to        
                          configured email        
                          delivery.               

  FR-001.6                Users can request       Should
                          account deletion and    
                          deletion of their       
                          server-side personal    
                          data.                   
  -----------------------------------------------------------------------

### FR-002 --- Individual timers

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-002.1                Users can create a      Must
                          named timer with a      
                          duration.               

  FR-002.2                Users can view saved    Must
                          timers.                 

  FR-002.3                Users can edit and      Must
                          delete saved timers.    

  FR-002.4                Users can start, pause, Must
                          resume, and reset an    
                          active timer.           

  FR-002.5                The application         Must
                          displays remaining time 
                          and timer state.        

  FR-002.6                The application can     Should
                          notify the user when a  
                          timer completes, where  
                          supported and           
                          permitted.              

  FR-002.7                A timer can have an     Should
                          optional default        
                          playlist association.   

  FR-002.8                Editing or deleting a   Must
                          saved timer does not    
                          rewrite historical      
                          session records.        
  -----------------------------------------------------------------------

### FR-003 --- Timer routines

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-003.1                Users can create, view, Must
                          edit, and delete named  
                          routines.               

  FR-003.2                A routine contains an   Must
                          ordered sequence of     
                          stages.                 

  FR-003.3                Each stage has a name   Must
                          and duration.           

  FR-003.4                Users can add, remove,  Must
                          and reorder stages.     

  FR-003.5                A routine has a default Must
                          stage transition mode:  
                          automatic or manual.    

  FR-003.6                A stage can optionally  Should
                          override the routine's  
                          default transition      
                          mode.                   

  FR-003.7                In automatic mode, the  Must
                          next stage starts when  
                          the current stage       
                          completes.              

  FR-003.8                In manual mode, the     Must
                          application waits for   
                          the user to confirm     
                          before starting the     
                          next stage.             

  FR-003.9                Users can pause and     Must
                          resume a routine.       

  FR-003.10               Users can skip the      Must
                          current stage.          

  FR-003.11               Users can end a routine Must
                          before it finishes.     

  FR-003.12               The interface displays  Must
                          the current stage and   
                          overall routine         
                          progress.               

  FR-003.13               A routine or stage can  Should
                          have an optional        
                          playlist association.   

  FR-003.14               Changes to a saved      Must
                          routine do not alter    
                          the configuration       
                          snapshot of an existing 
                          session.                
  -----------------------------------------------------------------------

**Stage transition semantics**

-   **Automatic:** when a stage reaches zero, the next stage begins
    without user action.
-   **Manual:** when a stage reaches zero, it enters a waiting state.
    The user explicitly starts the next stage.
-   A stage-level setting, when present, overrides the routine default
    for the transition after that stage.
-   Skipping a stage is recorded distinctly from completing it.
-   The final stage completing ends the routine successfully.
-   Ending a routine early ends the active focus session and invokes the
    early-end flow.

### FR-004 --- Local music library and playlists

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-004.1                Users can import        Must
                          supported audio files   
                          from their device.      

  FR-004.2                The application stores  Must
                          imported audio data     
                          locally in              
                          browser-managed         
                          storage.                

  FR-004.3                Users can view tracks   Must
                          imported on the current 
                          device.                 

  FR-004.4                Users can create,       Must
                          rename, and delete      
                          playlists.              

  FR-004.5                Users can add and       Must
                          remove tracks from      
                          playlists.              

  FR-004.6                Users can reorder       Must
                          tracks in a playlist.   

  FR-004.7                The player supports     Must
                          play, pause, next,      
                          previous, seek, and     
                          volume controls where   
                          applicable.             

  FR-004.8                The player supports     Should
                          shuffle and repeat      
                          modes.                  

  FR-004.9                The interface displays  Should
                          available track         
                          metadata and playback   
                          progress.               

  FR-004.10               Playlists can be        Should
                          associated with timers, 
                          routines, or individual 
                          routine stages.         

  FR-004.11               The application detects Must
                          unavailable or removed  
                          local audio and         
                          explains the problem.   

  FR-004.12               Users can remove        Must
                          imported audio from     
                          local storage.          

  FR-004.13               The application         Should
                          communicates storage    
                          usage or quota errors   
                          where browser APIs      
                          permit.                 
  -----------------------------------------------------------------------

**Music and synchronisation boundary**

-   Audio binaries remain on the device and are not uploaded to the
    backend.
-   Playlist names, ordering, and track metadata may be account-backed
    and synchronised.
-   Each device maintains its own local audio assets and local mapping
    between playlist tracks and imported files.
-   A playlist may therefore appear on another device with tracks marked
    unavailable until the user imports matching audio on that device.
-   The application must not imply that music files themselves have
    synchronised.

**Initial format support**

The implementation should define and test a practical initial set of
formats, likely including MP3 and common browser-supported formats such
as WAV, Ogg, and M4A where supported. Actual playback support depends on
browser and operating-system codecs. Unsupported files must fail
gracefully.

### FR-005 --- Lightweight task management

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-005.1                Users can create tasks  Must
                          with a title.           

  FR-005.2                Users can edit and      Must
                          delete tasks.           

  FR-005.3                Users can mark tasks    Must
                          complete or incomplete. 

  FR-005.4                Tasks support Low,      Must
                          Medium, and High        
                          priority.               

  FR-005.5                Tasks support an        Should
                          optional description.   

  FR-005.6                Tasks support an        Should
                          optional due date.      

  FR-005.7                Users can view          Must
                          outstanding and         
                          completed tasks.        

  FR-005.8                Users can filter and    Should
                          sort tasks by status,   
                          priority, and due date. 

  FR-005.9                Users can associate a   Must
                          task with a focus       
                          session.                
  -----------------------------------------------------------------------

**Explicit task-management exclusions:** no projects, categories, tags,
subtasks, recurring tasks, task dependencies, or collaboration in the
initial scope.

### FR-006 --- Focus sessions and outcomes

A focus session is a recorded execution of an individual timer or timer
routine. It may optionally be associated with a task and playlist.

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-006.1                Users can start a       Must
                          session from a saved    
                          timer or routine.       

  FR-006.2                Users can optionally    Must
                          associate a task with a 
                          session.                

  FR-006.3                The application records Must
                          session start and end   
                          timestamps.             

  FR-006.4                The application records Must
                          planned and actual      
                          elapsed duration.       

  FR-006.5                The application records Must
                          whether a session       
                          completed normally or   
                          ended early.            

  FR-006.6                When a session is ended Must
                          early, the application  
                          prompts for an optional 
                          reason.                 

  FR-006.7                Users can dismiss the   Must
                          reason prompt and leave 
                          the reason unspecified. 

  FR-006.8                Users can add an        Should
                          optional note to a      
                          session.                

  FR-006.9                Session history         Must
                          preserves a snapshot of 
                          the timer/routine       
                          configuration used.     

  FR-006.10               Session history         Must
                          distinguishes           
                          completed, skipped, and 
                          unfinished routine      
                          stages.                 

  FR-006.11               Users can review        Must
                          historical sessions.    

  FR-006.12               Pausing a session does  Must
                          not trigger the         
                          early-end reason        
                          prompt.                 
  -----------------------------------------------------------------------

**Early-end reason categories**

The initial selectable categories are:

-   External interruption --- something outside the user's control
    interrupted the session.
-   Task completed early --- the intended task or goal was achieved
    before the timer ended.
-   Complication / blocker --- a problem prevented further progress.
-   Lost focus / distraction --- the user became distracted or could not
    maintain focus.
-   Needed a break --- the user chose to stop and rest.
-   Other.
-   Unspecified --- the user dismissed the prompt or chose not to
    provide a reason.

The reason is optional. The application should not force a user to
explain an interruption.

**Session status and outcome**

Keep the technical session status separate from the user-selected
outcome reason:

-   Session status describes lifecycle state, such as active, paused,
    completed, ended early, or cancelled.
-   Outcome reason describes why the user ended a session early.
-   A normally completed session does not require an outcome reason.
-   A pause is not an interruption or an early end.
-   A skipped routine stage is a stage-level event, not necessarily a
    session-level failure.

The implementation should define how an explicit cancellation differs
from an early end. A recommended initial rule is: cancellation before
meaningful work is recorded as cancelled; a session that has begun and
is deliberately stopped is ended early. The UI should use clear wording
and avoid silently discarding recorded work.

### FR-007 --- Statistics and reporting

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-007.1                Users can view total    Must
                          focus time for a        
                          selected day or week.   

  FR-007.2                Users can view the      Must
                          number of completed     
                          sessions.               

  FR-007.3                Users can view session  Must
                          history over time.      

  FR-007.4                Users can view time     Should
                          associated with         
                          individual tasks.       

  FR-007.5                Users can view          Could
                          early-end reason counts 
                          or trends.              

  FR-007.6                Statistics distinguish  Must
                          actual focus time from  
                          planned duration.       
  -----------------------------------------------------------------------

Statistics should be descriptive rather than judgemental. Avoid streak
pressure, productivity grades, or assumptions that longer sessions are
always better.

### FR-008 --- PWA and application experience

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-008.1                The application is      Must
                          responsive across       
                          desktop, tablet, and    
                          mobile layouts.         

  FR-008.2                The application         Must
                          provides a valid web    
                          app manifest and        
                          install experience on   
                          supported platforms.    

  FR-008.3                The application         Must
                          provides an app shell   
                          and static asset        
                          caching through a       
                          service worker.         

  FR-008.4                The timer workspace     Must
                          provides controls       
                          without requiring       
                          navigation to another   
                          screen.                 

  FR-008.5                Music playback can      Must
                          continue while          
                          navigating between      
                          application screens,    
                          subject to browser      
                          lifecycle behaviour.    

  FR-008.6                The application         Must
                          communicates permission 
                          requirements and        
                          limitations for         
                          notifications and local 
                          file access.            

  FR-008.7                The application         Must
                          provides accessible     
                          labels, keyboard        
                          operation, and visible  
                          focus states.           
  -----------------------------------------------------------------------

## 5. Non-functional requirements

  -----------------------------------------------------------------------
  ID                                  Requirement
  ----------------------------------- -----------------------------------
  NFR-001                             Responsive UI suitable for
                                      supported desktop and mobile
                                      browsers.

  NFR-002                             Secure authentication and
                                      server-side authorisation on every
                                      account-owned resource.

  NFR-003                             Passwords are never stored in
                                      plaintext; use an established
                                      password hashing implementation.

  NFR-004                             Timer accuracy is based on
                                      timestamps/deadlines, not the
                                      number of interval callbacks
                                      executed.

  NFR-005                             The application recovers sensibly
                                      after refresh, browser restart, or
                                      temporary suspension.

  NFR-006                             Server-side data persists across
                                      sessions and devices.

  NFR-007                             Browser-local audio storage handles
                                      quota limits, missing files, and
                                      unsupported formats gracefully.

  NFR-008                             Core business logic is separated
                                      from UI and persistence concerns.

  NFR-009                             API inputs are validated and errors
                                      are returned consistently.

  NFR-010                             Automated unit, integration, and
                                      frontend tests cover important
                                      behaviour.

  NFR-011                             The application can be built and
                                      run reproducibly using documented
                                      instructions and Docker Compose.

  NFR-012                             The interface follows accessibility
                                      fundamentals, including semantic
                                      controls and keyboard support.

  NFR-013                             User data is isolated by account
                                      and protected in transit using
                                      HTTPS in deployment.

  NFR-014                             Offline capabilities are explicitly
                                      bounded; the application must not
                                      claim that server-backed changes
                                      have synced when they have not.
  -----------------------------------------------------------------------

## 6. UX and navigation proposal

Suggested primary navigation:

-   Dashboard
-   Focus / Timer workspace
-   Timers and routines
-   Tasks
-   Music library
-   Session history
-   Statistics
-   Settings

The timer workspace is the central screen. It should show the active
timer or routine stage, progress, pause/resume/skip/end controls,
selected task, and music controls.

A compact persistent player should remain available while navigating
between screens where browser behaviour permits.

## 7. Acceptance criteria for key workflows

### AC-001 --- Timer survives a page refresh

Given a timer is running, when the user refreshes the page and returns
to the application, the application reconstructs the timer state from
persisted timestamps and displays the correct remaining time or
completion state.

### AC-002 --- Manual routine transition

Given a routine stage is configured for manual transition, when its
duration expires, the application enters a waiting state and does not
start the next stage until the user confirms.

### AC-003 --- Automatic routine transition

Given a routine stage is configured for automatic transition, when it
expires, the next stage begins without user action.

### AC-004 --- Stage skip

Given a routine is running, when the user skips a stage, the stage is
recorded as skipped and the next stage follows the configured transition
behaviour.

### AC-005 --- Early session end

Given a focus session is active, when the user ends it before its
planned completion, the application offers the outcome-reason prompt.
The user can select a reason, add an optional note, or dismiss the
prompt.

### AC-006 --- Task association

Given a task is selected when a focus session starts, the resulting
session record references that task. Completing the timer does not
automatically mark the task complete.

### AC-007 --- Device-local music

Given a playlist exists in the user's account, when the user opens the
account on a second device, playlist metadata is available but audio
tracks without a local imported asset are shown as unavailable.

### AC-008 --- Account isolation

Given two different authenticated users, when one user requests or
attempts to modify the other's resource identifier, the backend denies
access without exposing the other user's data.

## 8. Assumptions and open product decisions

The following should be confirmed during technical design or
implementation:

-   Exact browser support matrix and minimum supported versions.
-   Exact supported audio formats.
-   Whether a session can be resumed after the browser or device has
    been closed for a long period.
-   Whether a routine can be paused while it is waiting for a manual
    transition.
-   Whether a user can change the selected task or playlist mid-session.
-   Exact cancellation semantics and whether cancelled sessions count
    toward statistics.
-   Whether notification support will use browser notifications, in-app
    alerts, or both.
-   Data retention and account deletion behaviour.
-   Whether playlist metadata is fully server-backed in the first
    release or initially device-local.

## 9. Release boundaries

### Release 1 --- Core application

-   Project foundation and authentication.
-   Account-backed tasks.
-   Individual timers and routines.
-   Basic local audio import and playback.
-   Core responsive dashboard and timer workspace.

### Release 2 --- Integrated experience

-   Playlist management and timer/routine associations.
-   Task association with focus sessions.
-   Session history and outcome reasons.
-   Multi-device access to server-backed data.
-   PWA installation and app-shell caching.

### Release 3 --- Refinement

-   Basic statistics and reporting.
-   Improved offline support and queued changes.
-   Keyboard shortcuts and UX refinements.
-   Additional notification behaviour.
-   Expanded test coverage, deployment, and documentation.

The release boundaries are implementation milestones, not permission to
ignore future data requirements. The initial schema should accommodate
the agreed session and account model.
