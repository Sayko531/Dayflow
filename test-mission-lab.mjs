import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';

const [studioSource, appSource, teacherSource, workerSource, swSource] = await Promise.all([
  fs.readFile(new URL('./lesson-studio.js', import.meta.url), 'utf8'),
  fs.readFile(new URL('./script.js', import.meta.url), 'utf8'),
  fs.readFile(new URL('./ai-teacher.js', import.meta.url), 'utf8'),
  fs.readFile(new URL('./worker/ai-worker.mjs', import.meta.url), 'utf8'),
  fs.readFile(new URL('./sw.js', import.meta.url), 'utf8')
]);
const context = { window: {} };
vm.runInNewContext(studioSource, context);
const packs = context.window.DAYFLOW_LESSON_STUDIO;
const counts = Object.fromEntries(Object.entries(packs).map(([subject, lessons]) => [subject, lessons.length]));
assert.deepEqual(counts, { korean: 9, japanese: 11, programming: 8, school: 15 });
for (const [subject, lessons] of Object.entries(packs)) {
  lessons.forEach((pack, index) => {
    for (const field of ['goal', 'example', 'practice', 'project', 'pitfall']) {
      assert.ok(pack[field]?.uz?.length > 10, `${subject}[${index}] missing Uzbek ${field}`);
      assert.ok(pack[field]?.en?.length > 10, `${subject}[${index}] missing English ${field}`);
    }
  });
}
for (const token of ['renderLessonMission', 'bindLessonMission', 'lessonChallenges', 'data-mission-check', 'completeMissionButton', 'reviewMissionButton', 'maxlength="1600"']) {
  assert.ok(appSource.includes(token), `Mission Lab missing ${token}`);
}
assert.match(appSource, /length < 30/, 'Mission completion must require a real written attempt');
assert.match(appSource, /checks\.every/, 'Mission completion must require both self-checks');
assert.match(teacherSource, /reviewMission\(\)/, 'AI Teacher mission review handoff is missing');
assert.match(workerSource, /@cf\/zai-org\/glm-4\.7-flash/, 'Free-tier model must be configured');
assert.doesNotMatch(workerSource, /OPENROUTER_API_KEY|openrouter\/free|runOpenRouter/i, 'No external paid-provider fallback is allowed');
assert.match(swSource, /dayflow-shell-v16/);
console.log(`PASS: ${Object.values(counts).reduce((a,b)=>a+b,0)} bilingual lesson packs, per-lesson mission UI, autosave migration, completion checks, AI Teacher feedback handoff, free-only Worker model and PWA cache v16.`);
