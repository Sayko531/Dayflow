import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const script = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const start = script.indexOf('const LESSONS =');
const end = script.indexOf('const CURRICULUM =', start);
assert.ok(start >= 0 && end > start, 'lesson catalogue must exist');
const source = script.slice(start, end).replace('const LESSONS =', 'globalThis.LESSONS =');
const context = {};
vm.createContext(context);
vm.runInContext(source, context);
let total = 0;
for (const [subject, lessons] of Object.entries(context.LESSONS)) {
  assert.ok(lessons.length > 0, `${subject} must contain lessons`);
  for (const [index, lesson] of lessons.entries()) {
    assert.ok(lesson.title?.trim(), `${subject}[${index}] needs a title`);
    assert.ok(lesson.description?.trim(), `${subject}[${index}] needs a learning outcome`);
    assert.ok(lesson.content?.replace(/<[^>]*>/g, ' ').trim().length >= 45, `${subject}[${index}] needs core teaching material`);
    total++;
  }
}
assert.equal(total, 43, 'all current lessons must remain available');
assert.match(script, /function renderCourseLessonNavigation\(subject, index\)/, 'course reader navigation must be present');
assert.match(script, /id="backToCourse"/, 'lesson reader must provide a course overview return');
assert.match(script, /id="previousCourseLesson"/, 'lesson reader must provide previous lesson navigation');
assert.match(script, /id="nextCourseLesson"/, 'lesson reader must provide next lesson navigation');
assert.match(script, /course-core-content/, 'lesson reader must show a dedicated core material section');
assert.match(script, /function renderCourseCoreContent\(subject, index, lesson\)/, 'core material renderer must exist');
assert.match(script, /English reference notes/, 'Uzbek lessons must retain optional English reference notes');
const teacher = fs.readFileSync(new URL('./ai-teacher.js', import.meta.url), 'utf8');
const worker = fs.readFileSync(new URL('./worker/ai-worker.mjs', import.meta.url), 'utf8');
assert.match(teacher, /slice\(0, 1100\)/, 'AI Teacher frontend must send a fuller lesson excerpt');
assert.match(worker, /slice\(0, 1100\)/, 'Worker must accept the fuller lesson excerpt');
assert.match(worker, /STRICT SCOPE/, 'AI Teacher scope guard must remain present');
const sw = fs.readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
assert.match(sw, /dayflow-shell-v24/, 'PWA cache must be bumped');
assert.match(script, /lessonContent\.prepend\(detail\)/, 'selected lesson must be promoted above the course path');
assert.match(script, /document\.body\.classList\.add\("learning-focus-mode"\)/, 'opening an academy path must enable the wide workspace');
console.log(`PASS: ${total} lessons retain core teaching material; course reader has previous/next/back navigation and progress; AI Teacher receives up to 1,100 characters of lesson context; scope guard and PWA cache update are present.`);
