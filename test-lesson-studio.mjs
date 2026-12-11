import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const script = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const studioSource = fs.readFileSync(new URL('./lesson-studio.js', import.meta.url), 'utf8');
const start = script.indexOf('const LESSONS = {');
const end = script.indexOf('const CURRICULUM = {', start);
assert.ok(start >= 0 && end > start, 'LESSONS data block must exist');
const lessonSource = script.slice(start, end).replace('const LESSONS =', 'globalThis.LESSONS =');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(lessonSource, context);
vm.runInContext(studioSource, context);

const lessons = context.LESSONS;
const packs = context.window.DAYFLOW_LESSON_STUDIO;
assert.deepEqual(Object.keys(packs).sort(), ['japanese', 'korean', 'programming', 'school']);
let total = 0;
for (const subject of Object.keys(lessons)) {
  assert.equal(packs[subject].length, lessons[subject].length, `${subject} pack count must match lesson count`);
  lessons[subject].forEach((lesson, index) => {
    const pack = packs[subject][index];
    assert.ok(lesson.title, `${subject}[${index}] lesson title missing`);
    for (const field of ['goal', 'example', 'practice', 'project', 'pitfall']) {
      assert.ok(pack[field]?.uz?.trim(), `${subject}[${index}] ${field} Uzbek text missing`);
      assert.ok(pack[field]?.en?.trim(), `${subject}[${index}] ${field} English text missing`);
    }
    total++;
  });
}
assert.equal(total, 43, 'The studio must cover all 43 current lessons');
assert.match(script, /renderLessonStudio\(subject, index\)/, 'lesson renderer must be integrated');
assert.match(script, /function bindLessonStudio\(subject, index\)/, 'lesson studio binder remains safely defined');
assert.ok(script.includes('window.DAYFLOW_AI_TEACHER?.setSubject(subject)'), 'AI Teacher should be selected for the active Academy');
assert.ok(script.includes('askTeacherAboutLesson'), 'lesson-to-teacher handoff should be present');
const teacher = fs.readFileSync(new URL('./ai-teacher.js', import.meta.url), 'utf8');
assert.match(teacher, /window\.DAYFLOW_AI_TEACHER =/);
assert.match(teacher, /async function submitQuestion/);
const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
assert.ok(html.indexOf('lesson-studio.js') < html.indexOf('script.js'), 'lesson data must load before the app script');
assert.ok(html.includes('id=\"aiTeacherPanel\"'), 'AI Teacher panel should be restored');
assert.ok(html.indexOf('ai-config.js') < html.indexOf('ai-teacher.js'), 'AI config must load before teacher controller');
console.log(`PASS: ${total} bilingual lesson packs; interactive four-stage workshop binder, subject-specific checkpoint, AI Teacher panel and lesson handoff are present; live responses still require a deployed Worker endpoint.`);
