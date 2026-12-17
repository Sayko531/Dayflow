## DAYFLOW 3.6 — DURI skeletal 3D rig

The lesson companion is now rendered as a real-time Three.js 3D character rather than a still image split into overlapping layers. The approved DURI identity is retained in the model design: dark bob haircut and fringe, white over-ear headphones, orange hoodie with the white Hangul “한” mark, warm face, blush and friendly expression. The four approved artwork references remain in `assets/mascots/` and are not overwritten.

- Added a hierarchical 16-bone armature (hips, spine, chest, neck, head, jaw, arms, hands and legs).
- Added weighted `SkinnedMesh` geometry for the hoodie torso, both upper/lower sleeves and both upper/lower legs; head, hands, shoes, headphones and facial parts are attached to their relevant bones.
- Added Three.js `AnimationMixer` clips for idle breathing, friendly wave, celebration and thinking, with smooth fades back to idle.
- Added procedural blinking and speech-state mouth movement driven by the browser speech utterance lifecycle. This is speech-timed mouth animation, not phoneme-accurate viseme lip-sync.
- Kept contextual automatic voice: welcome, selected question cues, milestone praise and occasional gentle retry prompts; no manual Speak/Voice/Sound controls. Browser voice availability varies by OS/browser.
- Uses pinned Three.js 0.180.0 from jsDelivr with an unpkg fallback. First load needs an internet connection and WebGL support; the local rig module is included in the PWA app shell.
- The four approved original artwork files and reference remain in the project as design references. The live lesson character is a newly modelled 3D interpretation of the same DURI design, not a pixel-identical conversion of the illustration.
- PWA cache bumped to v24.

Validation: JavaScript syntax checks, 16-bone/SkinnedMesh/AnimationMixer structure test, and the complete existing Node regression suite pass. A full browser visual test could not be completed in this build environment because external Three.js CDN access is unavailable here; test the 3D stage through localhost with internet access and WebGL enabled.

## DAYFLOW 3.5 — DURI companion restoration

The lesson companion now uses the four approved DURI artwork assets from the previous project version (Modern 3D, Premium 2D, Anime-inspired, Hybrid). The generated SVG replacement has been removed. A layered puppet presentation animates the artwork's head/body layers, with speech-mouth, blink, celebration and thinking overlays. Voice is automatic and contextual: a lesson welcome, occasional question cues and selected milestone/retry prompts; it is intentionally not spoken after every answer. Manual voice/sound/speak buttons have been removed. Browser speech depends on installed language voices and browser autoplay rules. The service worker cache is v23 and precaches all four artwork files.

# DAYFLOW 3.2 — Full-Screen Academy & Instant Lesson Entry

DAYFLOW is a lightweight HTML, CSS and Vanilla JavaScript web app. It stores personal data in the browser and includes a PWA offline shell.

## Project files

- `index.html` — complete interface and all app sections
- `style.css` — responsive dark dashboard styling
- `script.js` — app logic, local storage, planner, learning engine, quizzes and timer
- `lesson-studio.js` — bilingual structured teaching packs for all 43 current lessons
- `ai-config.js` — public Worker endpoint setting (blank until deployment; no secrets)
- `ai-teacher.js` — subject-isolated AI Teacher interface and lesson handoff
- `worker/` — Cloudflare Worker backend, configuration and tests
- `manifest.json` — PWA metadata
- `sw.js` — offline app-shell cache
- `icon.svg` — DAYFLOW app icon
- `test-*.mjs` — curriculum, lesson, migration and backend checks

## Run locally

1. Extract the ZIP into a folder.
2. Open the folder in VS Code.
3. Start a local server with Live Server, or run `python -m http.server 5500` in the project folder.
4. Open `http://localhost:5500`.

Service workers, PWA installation and browser notifications require HTTPS or localhost. The offline shell is cached after the first successful load. Prayer-time refresh and external resources require an internet connection.

## Included features

- Dashboard with daily task preview, progress and next prayer summary
- Daily routine: add, complete and delete tasks; recurring default tasks refresh by date
- Monday–Saturday school focus planner
- Prayer schedule from the configured DAYFLOW Worker, with refresh and browser reminders
- Four learning paths only: Korean, Japanese, Programming, and School / Dongseo University Game Development preparation
- Korean and Japanese use a Duolingo-inspired learning path with winding lesson nodes, unit banners, XP, streak cues and daily quests
- Academy entry prioritizes course lessons; AI Teacher is placed after the learning content and supplementary resources
- Focused lesson mode expands the active lesson to the available workspace and compacts surrounding navigation
- Programming editor and preview expand to use the available screen area
- Language lessons use a one-question-at-a-time exercise flow with answer selection, instant feedback, saved scores, spaced review and retry
- Programming uses a Coddy-inspired coding workspace with HTML / CSS / JavaScript tabs, line numbers, Tab indentation, Ctrl+Enter run shortcut, saved drafts, live preview, console output and automatic lesson checks
- Programming preview runs in a sandboxed iframe without same-origin access; it is a lightweight browser practice runner, not a full remote execution service
- School / Dongseo retains its structured academic roadmap, subject lessons, quizzes and preparation materials
- Current lessons are mapped into the roadmap; modules marked “Coming next” are honest future curriculum items, not clickable or falsely presented as completed content
- Korean and Japanese curricula from beginner through intermediate and advanced topics, with alphabet, vocabulary, grammar, reading, listening and speaking practice
- Programming lessons covering HTML, CSS, JavaScript, Flexbox, DOM events, problem solving and debugging
- School preparation covering Mathematics, Physics, Computer Science, Game Development Fundamentals and Academic English
- Classroom-style lesson studio for all 43 current lessons: learning objectives, worked examples, guided practice, mini projects and common-mistake notes in Uzbek and English
- Student profile with editable display name, short bio, learning goal and daily study target
- Student profile dashboard with completion score, daily study-target progress, total study time, streak, quiz results and per-Academy progress
- Learning Hub overview metrics and per-Academy progress indicators
- School / Dongseo roadmap search and lesson-status filters (not started / in progress / completed)
- Hybrid lesson flow for all 43 current lessons: Learn → Apply → Teach back
- 43 subject-specific practical missions, with per-lesson checklist progress saved locally
- Lesson quizzes remain a separate knowledge check; checklist completion alone does not mark a lesson as passed
- Lesson quizzes, bounded assessment history (last 100 attempts), saved scores and completion tracking
- Spaced-repetition review queue: quiz scores schedule a review in 1, 3 or 7 days; weaker results return sooner
- Learning Hub review queue and recent assessment record
- Saved lessons shelf in Learning Hub, with resume and remove controls
- Adjustable lesson duration from 30 to 180 minutes in 15-minute steps
- Focus timer with start, pause, resume, reset and local persistence
- Lesson notes and last-opened lesson resume
- Browser speech synthesis for Korean/Japanese pronunciation practice when the device has a suitable voice installed
- Progress, streaks, achievements, local backup export and reset
- Interface language selector: Uzbek / English only
- Responsive layout and installable PWA shell

## Curriculum foundation

The course data remains organized into staged levels, named modules and lesson groups. Each available lesson belongs to a named module and level, with progress derived from existing completion records. Korean and Japanese include beginner-to-advanced language stages; Programming progresses from web foundations through interaction and debugging; School separates core subjects from future applied Game Development preparation. Planned modules are visibly marked as upcoming so the interface does not claim that unfinished lessons already exist. The DAYFLOW 3.0 section above describes the updated subject-specific interfaces.

## Learning and AI capability note

The Study Coach included here works offline using lesson-aware study prompts and simple rule-based guidance. It is not a connected generative-AI model. A real AI tutor needs a protected server-side API endpoint; a private API key must not be placed in browser JavaScript. Browser speech synthesis is used for pronunciation playback; speech recognition is not required and no audio is uploaded.

## Data and privacy

Tasks, settings, lesson completion, quiz results, notes and study sessions are saved in `localStorage` on the current browser/device. Use **Export backup** in Settings to download a JSON backup before clearing browser data.

## DAYFLOW 3.0 learning experience

The Learning Hub places its four learning paths immediately after the overview. Korean and Japanese have a Duolingo-inspired unit-and-node journey with sequential unlocks, completed/current/locked states, XP derived from completed lessons and quiz results, streak indicators and a daily quest prompt. Programming has a separate Coddy-inspired course workspace with a course sidebar, per-lesson coding challenge, HTML/CSS/JS editor tabs, local draft persistence, Run, sandboxed live preview, console output, Reset and automatic checks for eight lesson-aligned coding challenges. School / Dongseo continues to use the structured academic curriculum. Existing lesson packs, quizzes, assignments, missions, saved lessons, profile and study data are retained.

The Service Worker cache is `dayflow-shell-v17`; it includes the updated Learning Hub interface and coding workspace.

## AI Teacher status

The Study Coach remains a separate offline, rule-based helper. AI Teacher is visible and wired to its subject-isolated backend controller. The Worker uses Cloudflare Workers AI only (`@cf/zai-org/glm-4.7-flash`); it has no OpenRouter fallback, no API-key secret, and no paid-provider path. Live replies still require a guardian-managed Cloudflare Workers Free deployment and the resulting public Worker URL in `ai-config.js`. If the free daily AI allowance is exhausted, requests stop until reset; the project must not be upgraded to a paid plan.


## AI Teacher backend setup

- The subject-isolated chat frontend and Worker implementation are included and the frontend is active.
- AI Teacher has a dedicated subject controller for Korean, Japanese, Programming and School / Dongseo. Live AI requests remain unavailable until the Worker endpoint is deployed and configured.
- `ai-config.js` contains only a public Worker URL placeholder; no API keys belong in frontend files.
- `worker/ai-worker.mjs` uses Cloudflare Workers AI only (`@cf/zai-org/glm-4.7-flash`). No OpenRouter provider or paid fallback is present.
- Server-side topic checks block obvious out-of-scope questions and each Academy has a fixed teaching instruction.
- Read `worker/README.md` before deployment. Use a Workers Free account only; do not enable a paid plan. A parent/guardian must manage account setup and deployment.

Before a public launch, strengthen the Worker prototype's in-memory per-IP throttle with a durable Cloudflare Rate Limiting binding or Turnstile. CORS is not authentication; the current endpoint is not yet production-hardened.


## Curriculum checks

Run `node test-academy-depth.mjs` to verify every lesson has module mapping and a valid quiz. Run `node test-curriculum.mjs` to verify all 43 available lessons are mapped exactly once and the new expandable syllabus renders. Run `node test-hybrid-lessons.mjs` to verify all 43 practical missions and saved three-stage checklists. Run `node test-lesson-studio.mjs` to verify the 43 bilingual lesson packs and restored AI Teacher handoff. Run `node test-profile-learning.mjs` to verify the student profile, saved-lesson migration and Learning Hub shelf. Run `node worker/test-ai-worker.mjs` to test AI topic boundaries and the existing free-provider fallback behaviour.


## DAYFLOW 2.2 — Classroom-style lesson studio

Each of the 33 lessons available in DAYFLOW 2.2 had a bilingual teaching pack with a learning objective, a worked example, guided practice, a small project and a common-mistake explanation. The lesson studio remains bilingual and includes all five teaching elements. AI Teacher is restored in DAYFLOW 2.4; live responses still require the Worker endpoint to be deployed and configured.


## DAYFLOW 2.3 — Student Profile & Learning Workspace

- Added a student profile with display name, short introduction, learning goal and daily study target. No email, password or sensitive identity fields are collected.
- Added profile completion, total completed lessons, passed quizzes, study time, current streak and per-Academy progress. Selecting an Academy from the profile opens that course.
- Profile data and daily focus-time totals are stored locally in the existing `dayflow_data_v1` record. The migration supplies safe defaults and preserves existing tasks, lessons, quizzes, notes and timer data. This is a local profile, not an account or cloud-synced identity.
- Added Learning Hub overview metrics and progress indicators to all four Academy cards, plus saved lessons that can be resumed or removed.
- Added lesson and module search, status filters, level navigation, expandable module syllabus, clearer lesson states, module/level progress and a recommended next lesson.
- Restored AI Teacher panel and lesson handoff. The controller selects the correct subject-specific teacher and uses current lesson context; live replies require Worker deployment and a URL in `ai-config.js`.
- Updated the offline Study Coach text so it does not imply that a live AI tutor is available.
- Bumped the PWA cache to `dayflow-shell-v11`.


## DAYFLOW 2.4 — Academy Workspace & AI Teacher Restore

- Rebuilt the Academy course roadmap as a syllabus with level navigation, expandable modules, lesson status, progress, quick course statistics and a recommended next lesson.
- Added module-title and lesson-title search while preserving lesson-status filters.
- Added a saved-lessons shelf to Learning Hub, with resume and remove actions.
- Added backwards-compatible local storage migration for saved lesson IDs.
- Restored AI Teacher panel and its frontend controller. Selecting an Academy switches to its dedicated subject teacher; lesson pages can hand off the current lesson context.
- The AI endpoint remains blank until the Cloudflare Worker is deployed; the interface is restored but live AI replies are not claimed.
- Updated service-worker shell cache to `dayflow-shell-v11`.


The School / Dongseo pathway now includes 15 available lessons: three each for Mathematics, Physics, Computer Science, Game Development and Academic English. Each new lesson includes worked theory, guided practice, a mini project, a common-mistake note, a practical mission and a two-question knowledge check.

## DAYFLOW 2.6 — Classroom Assignment Workspace

Every available lesson now includes a practical assignment workspace based on its bilingual mini-project prompt. Students can write an answer, see a live word count, self-check completeness/review/explanation criteria, and submit the work. Drafts are automatically saved locally while typing and can be resumed later. Submitted work appears in a Learning Hub inbox with a shortcut to reopen the lesson. The workspace is intentionally transparent: it stores student work and self-review, but does not pretend to provide automatic teacher grading. Existing user data is preserved by a backwards-compatible localStorage migration.

Run `node test-assignment-workspace.mjs` to verify all 43 bilingual assignment prompts and the assignment submission, validation, draft persistence and inbox integration.

## DAYFLOW 2.7 — Course Reader

Every lesson now opens in a focused course-reader view with its lesson number, overall Academy completion progress, previous/next lesson controls and a direct return to the syllabus. Core lesson material is visually separated from the bilingual lesson studio, Learn → Apply → Teach back guide, practical assignment, quiz and study tools. Uzbek mode uses the bilingual lesson pack for its core explanation and keeps the original English notes in an optional reference disclosure; English mode shows the original core notes directly. All 43 lessons and existing local progress are preserved.

AI Teacher uses a single Cloudflare Workers AI model (`@cf/zai-org/glm-4.7-flash`) with no external fallback. The Worker remains undeployed in this package; live replies begin only after a guardian-managed deployment and endpoint configuration. The PWA shell cache is `dayflow-shell-v17`.

Run `node test-course-reader.mjs` to verify lesson material, reader navigation, expanded AI Teacher lesson context and PWA cache version.


## DAYFLOW 2.8 — Interactive Mission Lab & Free-only AI Teacher setup

- Added a per-lesson Mission Lab for all 43 lessons, with subject-specific mission framing, the lesson's guided challenge, a bonus task, expandable worked-example hint and common-mistake reminder.
- Added a 1,600-character mission workspace with live word count, autosaved drafts and a two-step self-check. Completed missions persist locally without falsely claiming automatic grading.
- Added a direct “Ask AI Teacher” handoff that sends the student's current mission answer for feedback within the selected Academy's subject boundary.
- Improved AI Teacher's teaching instructions to use hooks, everyday analogies, step-by-step explanations, worked examples and small follow-up challenges.
- Replaced the deprecated Llama 3.1 model and removed the optional OpenRouter route. The Worker now uses only Cloudflare Workers AI GLM-4.7-Flash; if the free quota is unavailable, it fails closed instead of attempting another provider.
- Updated Worker setup notes with the current 10,000-Neuron/day Workers Free allocation, exact-origin CORS setup and guardian-managed deployment steps. No API key or paid account is required by the Worker code.
- Added backwards-compatible `lessonChallenges` local-storage migration and bumped the PWA shell cache to v16.
- Added a regression test for mission coverage, autosave, completion validation and AI handoff.


## DAYFLOW 2.9 — Interactive Lesson Workshop

- Each available lesson now opens with a four-stage interactive workshop: understand the concept, explore a worked example, try a guided task, and complete an immediate-feedback checkpoint.
- The checkpoint uses the first existing subject-specific lesson question and explains why the answer is correct. It is a formative check and does not alter quiz scores or completion records.
- Workshop navigation supports keyboard-accessible buttons and responsive layouts. Existing course content, AI Teacher, assignments, Mission Lab, saved progress and local data remain in place.
- PWA shell cache is updated to v16.


## DAYFLOW 3.3 — DURI Companion

The lesson practice panel now includes the four DURI styles from the user's approved reference: Modern 3D, Premium 2D, Anime-inspired and Hybrid. The selected style is saved locally. DURI has subtle idle motion, a gentle correct-answer bounce, a calm retry tilt and soft sparkle details. Motion respects the operating system's reduced-motion preference.

Each lesson practice session contains ten rounds. The existing authored questions remain first, with additional true/false, quick-recall and mini-challenge variations. Existing scoring, review scheduling and retry behavior are preserved.

Voice and sound are separate opt-in controls in the DURI panel. Voice uses the browser/operating-system speech synthesis voices (availability and pronunciation depend on installed voices); sound uses a short generated Web Audio cue. Neither plays automatically until enabled.


### DURI animation update (3.3.1)
DURI now has a visible idle float/breathing loop, a distinct celebration bounce with floating heart and star effects, and a curious thinking tilt with a short question-mark cue. Reactions return to idle automatically. The approved character artwork is preserved; motion is applied through CSS transforms and layered effects rather than replacing the source character image. Reduced-motion preferences are respected.

### Live DURI companion (3.4)
DURI is now drawn as inline layered SVG markup, not loaded from a PNG/JPG. CSS animates the character's body, head, arms, blinking eyes and reactions. When browser Speech Synthesis starts speaking, the mouth animation is enabled until speech ends. Enable Voice and use **DURI speaks** to test it. Available voices depend on the browser and operating system; mouth movement is a visual speaking loop, not phoneme-accurate lip sync.
