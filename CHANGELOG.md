# DAYFLOW 3.5 — Restored DURI Art + Contextual Companion

- Restored the four approved DURI artwork files from the 3.3 project: Modern 3D, Premium 2D, Anime-inspired and Hybrid.
- Removed the manual voice, sound and speak buttons from the lesson companion.
- Added contextual automatic speech: lesson welcome, selected question cues, occasional milestone praise and limited gentle retry prompts. DURI does not speak after every answer.
- Added a layered image puppet rig with independently animated head/body layers, speech-mouth overlay, blink overlay, celebration arms and thinking reactions.
- Added voice selection by Korean/Japanese/English locale when a matching browser voice exists; speech falls back to the browser default voice.
- Updated service-worker cache to v23 and precached approved mascot artwork for offline use.
- Browser speech availability depends on installed system voices and browser autoplay policy.

# DAYFLOW — update notes

## DAYFLOW 3.2 — Full-Screen Academy & Instant Lesson Entry

- Opening Korean, Japanese, Programming, or School now switches the academy into a wide workspace with compact navigation.
- Selecting a lesson immediately promotes its content to the top of the lesson area; the user no longer has to scroll past the course path to reach it.
- Lesson-reading view hides the course path and expands lesson materials across the available screen width.
- Bumped the PWA app-shell cache to `dayflow-shell-v19`.

## DAYFLOW 3.1 — Lesson-First Academy & Focus Mode

- Moved AI Teacher below the lesson area and supplementary resources across all four learning paths; Academy entry now presents the course roadmap and lessons first.
- Added focused lesson mode: opening a lesson expands the reading/workspace area, hides the roadmap while the lesson is active, and compacts the sidebar and top navigation.
- Expanded Programming editor, preview and lesson content to use the available screen area, with responsive single-column layout on smaller screens.
- Preserved existing lesson records, AI Teacher bindings, course data and progress storage.
- Bumped the PWA app-shell cache to `dayflow-shell-v18`.

## DAYFLOW 3.0 — Duolingo-inspired Language Paths & Coddy-inspired Programming Lab

- Reworked Korean and Japanese course overviews into a unit-based, winding lesson path with current, completed and locked nodes.
- Added XP indicators derived from existing lesson completion and quiz records, streak indicators and daily quest prompts.
- Added a one-question-at-a-time Korean/Japanese lesson flow with answer selection, immediate feedback, completion results, retry and spaced-review scheduling.
- Reworked Programming into a separate coding-course workspace with a lesson sidebar and per-lesson hands-on challenges.
- Added HTML, CSS and JavaScript editor tabs, line numbers, Tab indentation, Ctrl+Enter run shortcut, per-lesson local draft saving, Run, sandboxed iframe preview, console output, reset and automatic checks for eight lesson-aligned coding challenges.
- Kept the coding preview sandboxed without `allow-same-origin`; the browser runner is a lightweight learning tool, not a full server-side execution platform.
- Kept School / Dongseo's structured curriculum and preserved existing lesson, quiz, assignment, mission, profile and progress data.
- Moved the four learning-path cards directly below the Learning Hub overview.
- Bumped the PWA app-shell cache to `dayflow-shell-v17`.
- Added coding-workspace regression checks and updated curriculum UI checks.

## Curriculum Foundation Update

- Added a structured course roadmap to each of the four Academies.
- Grouped all 33 currently available lessons into named modules and learning levels.
- Added module-level completion indicators based on the existing local progress records.
- Added clear upcoming-module labels for curriculum content that is planned but not yet written.
- Kept the existing lesson quizzes, focus timer, notes, completion tracking and AI Teacher integration intact.
- Bumped the PWA app-shell cache to `dayflow-shell-v7` so returning users receive the updated course interface.
- Added an automated curriculum mapping test.

This is the first curriculum phase. More detailed lesson content, practice missions, portfolio projects and additional AI provider adapters are separate future stages.

## Hybrid Lesson Experience Update

- Added a guided three-stage learning flow to every available lesson: Learn, Apply, and Teach back.
- Wrote 33 lesson-specific practice missions across Korean, Japanese, Programming and School / Dongseo preparation.
- Added per-lesson checklist progress with accessible toggle controls and automatic local saving.
- Kept lesson quizzes as a separate knowledge check; completing the checklist does not falsely mark a lesson as passed.
- Added a clear lesson outcome line and responsive guided-practice styling.
- Extended saved DAYFLOW data with a backward-compatible `lessonSteps` field; existing users' data remains intact.
- Bumped the PWA cache to `dayflow-shell-v8`.
- Added an automated hybrid lesson test covering all 33 practice missions, all three stages in Uzbek and English, and saved progress rendering.

## DAYFLOW 2.2 — Classroom-style lesson studio

- Added 33 bilingual (Uzbek / English) lesson packs across Korean, Japanese, Programming and School / Dongseo preparation.
- Every lesson now includes a clear learning objective, worked example, guided practice task, mini project and a common-mistake note.
- Added a direct lesson-to-AI-Teacher handoff: learners can send the current lesson context as a guided teaching request without copying text manually.
- Kept the existing Learn → Apply → Teach back checklist, quiz scoring, notes, timers and local progress data intact.
- Added `lesson-studio.js` to the offline app shell and bumped the Service Worker cache to `dayflow-shell-v9`.
- Added `test-lesson-studio.mjs` to verify all 33 lessons have complete Uzbek and English studio content and an AI Teacher handoff.


## DAYFLOW 2.3 — Student Profile & Learning Workspace

- Added a local student profile with display name, short bio, learning goal and daily study target.
- Added profile completion, daily target progress, study metrics, streaks, quiz results and clickable per-Academy progress.
- Added Learning Hub course metrics and progress bars on the four Academy cards.
- Added lesson search and status filtering to Academy roadmaps.
- Preserved all previous local data with backward-compatible profile and daily study-history migrations.
- Temporarily paused AI Teacher: removed its panel markup, stopped loading its frontend script and removed the lesson-to-AI handoff. Worker source remains dormant for a future verified release.
- Updated offline helper copy to make the AI pause explicit and bumped the PWA cache to `dayflow-shell-v10`.
- Added a profile and Learning Hub contract test.


## DAYFLOW 2.4 — Academy Workspace & AI Teacher Restore

- Restored the AI Teacher panel and frontend controller; it is no longer removed or paused.
- Academy selection automatically selects its isolated Korean, Japanese, Programming or School tutor.
- Added a lesson-aware “Ask AI Teacher” action and preserved the blank public endpoint until a Worker is deployed.
- Expanded the School / Dongseo curriculum from 5 to 15 available lessons (three lessons in each core subject), with bilingual lesson packs, practical missions and knowledge checks.
- Rebuilt the course syllabus with level navigation, expandable modules, lesson states, progress, course stats and a recommended next lesson.
- Added saved lessons with local persistence, a Learning Hub shelf, resume and remove actions.
- Added a backwards-compatible `savedLessons` storage migration.
- Updated service-worker cache to v11 and expanded curriculum/AI integration tests.


## DAYFLOW 2.5 — Smart Revision & Assessment Record

- Added a spaced-repetition review queue to Learning Hub. Quiz scores schedule the next review after 1 day (<70%), 3 days (70–84%), or 7 days (85%+).
- Added a recent assessment record showing the latest five quiz attempts.
- Quiz attempt history is capped at 100 entries to keep local storage bounded.
- Added backward-compatible `reviewSchedule` and `quizAttempts` migration defaults; existing profile, planner, lesson, notes, and progress data remain intact.
- Bumped the PWA shell cache to v12.
- AI Teacher remains restored in the Academy UI; live responses still require the Worker endpoint to be deployed and configured.

## DAYFLOW 2.6 — Classroom Assignment Workspace

- Added a practical assignment workspace to every available lesson, using the existing bilingual mini-project prompt as the task.
- Added an answer editor with a 5,000-character limit and live word count.
- Added automatic local draft saving while typing and while changing self-review criteria; leaving and reopening a lesson preserves the draft.
- Added a three-point learner self-check before submission. The interface clearly distinguishes a saved student submission from an actual teacher grade; no automatic grade is fabricated.
- Added a Learning Hub assignment inbox showing submitted work with a shortcut back to the relevant lesson.
- Added backwards-compatible `assignmentSubmissions` storage migration without changing existing profile, lesson, quiz or timer data.
- Bumped the PWA app-shell cache to v13.

## DAYFLOW 2.7 — Course Reader & AI Teacher Lesson Context

- Added a dedicated course-reader header to every lesson with lesson number, course completion progress, previous/next navigation and a direct return to the course syllabus.
- Separated the core lesson material into a clearly labelled textbook section, followed by the bilingual lesson studio, three-stage learning guide, practical assignment, quiz and study tools. Uzbek mode now uses the bilingual lesson pack for its core explanation and keeps English reference notes optional.
- Kept all 43 lessons, four Academies, saved progress, assignment drafts and assessment history intact.
- Expanded the lesson excerpt passed to AI Teacher from 700 to 1,500 characters in both frontend and Worker, so lesson questions have more relevant context. Subject scope checks remain enabled.
- Bumped the PWA shell cache to v14 and updated regression tests.
- Live AI replies still require a deployed Worker endpoint; this update does not claim AI is connected.


## DAYFLOW 2.8 — Interactive Mission Lab & Free-only AI Teacher setup

- Added a per-lesson Mission Lab for all 43 lessons, with subject-specific mission framing, guided challenge, bonus task, expandable worked-example hint and common-mistake reminder.
- Added a 1,600-character mission workspace with live word count, autosaved drafts and a two-step self-check. Completed missions persist locally and are not represented as automatic grades.
- Added an AI Teacher handoff for mission feedback using the current student's answer and active lesson context.
- Improved AI Teacher's teaching style instructions: short hook, analogy, step-by-step explanation, worked example and follow-up challenge.
- Switched the Worker to Cloudflare Workers AI GLM-4.7-Flash only; removed the deprecated Llama 3.1 model and OpenRouter fallback. Free quota exhaustion fails closed rather than switching providers.
- Updated guardian-managed Workers Free deployment instructions and current free allowance notes.
- Added backward-compatible `lessonChallenges` storage and bumped the PWA cache to v16.


## 2.9 — Interactive Lesson Workshop
- Reworked the static lesson studio into a four-stage interactive learning flow.
- Added a subject-specific quick checkpoint with immediate correct/incorrect feedback and a concise explanation.
- Kept checkpoint attempts separate from graded lesson quizzes and existing progress records.
- Added responsive workshop navigation and bumped the service-worker cache to v16.

## DAYFLOW 3.3 — DURI companion + expanded lesson practice

- Added the four approved DURI visual variants (Modern 3D, Premium 2D, Anime-inspired, Hybrid) by isolating the artwork panels from the user's exact approved reference image; no new character redesign was introduced.
- Added a persistent style choice for the DURI companion in lesson practice.
- Added gentle idle float, happy bounce, thinking tilt, and subtle sparkle motion. Motion respects `prefers-reduced-motion`.
- Added independent Voice and Sound controls. Voice uses the browser's built-in speech synthesis where available; sound effects use a small Web Audio tone and only play after the learner enables sound.
- Expanded each existing lesson check to a 10-round session using the authored questions plus recall, true/false and mini-challenge variants. Existing answer scoring, progress, spaced review and retry behavior remain in place.
- Bumped the service-worker cache to v20 and precached the mascot assets.


## 3.3.1 — DURI visible animation fix

- Reworked DURI motion so the avatar stage visibly floats and gently breathes during idle practice.
- Added distinct celebratory bounce/squash motion for correct answers and curious tilt for incorrect answers.
- Added floating heart/star celebration effects and a brief thinking indicator.
- Reactions return automatically to idle; repeated answers restart the animation cleanly.
- Preserved all four approved DURI image styles and existing quiz/audio behavior.
- Updated the PWA shell cache to v21 so installed copies fetch the animation CSS/JS update.

## DAYFLOW 3.4 — Live DURI Character
- Replaced the static DURI bitmap in lesson practice with an original, layered inline SVG character built from independent head, hair, headphones, eyes, eyelids, mouth, torso, arms and hands.
- Added continuous idle motion, blinking, head tilts, arm movement, breathing, celebration gestures, thinking reactions and floating reaction effects.
- Added speech-state mouth animation tied to the browser Speech Synthesis utterance lifecycle, plus a manual “DURI speaks” demo control.
- Kept voice and sound effects as separate settings; added reduced-motion support.
- Removed unused raster mascot images from the active project and service-worker precache. Bumped PWA shell cache to v22.
- Browser screenshot automation was attempted but Chromium hung in the execution environment; this release is syntax-, test-, markup-, and package-validated, not visually browser-certified.


## DAYFLOW 3.6 — True DURI skeletal 3D companion
- Replaced the layered raster-image puppet with a real-time Three.js 3D scene; the lesson character is drawn from 3D geometry and never renders the approved JPG/WEBP as the moving avatar.
- Added a 16-bone hierarchical armature, weighted `SkinnedMesh` geometry for the hoodie torso, both upper/lower sleeves and both upper/lower legs, plus bone-attached head, face, headphones, hands and shoes.
- Added AnimationMixer clips: idle breathing, friendly wave, happy celebration and thinking, with fade transitions back to idle.
- Added timed blinking and speech-linked mouth motion. The mouth opens/closes during speech; phoneme/viseme-accurate lip-sync is not claimed.
- Kept the original four approved DURI artwork files unchanged as reference assets. The live 3D model preserves the same recognizable design cues (dark bob hair, white headphones, orange hoodie, white 한 mark).
- Kept contextual automatic voice and removed manual voice/sound/speak controls.
- Added pinned Three.js 0.180.0 CDN loading with a secondary CDN fallback; first render requires internet and WebGL.
- Bumped service-worker shell cache to v24 and precached `duri-3d.js`.
- Added `test-duri-rig.mjs`; all project regression tests pass. Browser visual verification remains outstanding because the build environment cannot reach the external Three.js CDN.
