import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const dataStart = source.indexOf('const LESSONS =');
const resourcesStart = source.indexOf('const RESOURCES =');
assert.ok(dataStart >= 0 && resourcesStart > dataStart, 'lesson and curriculum data block exists');
const dataBlock = source.slice(dataStart, resourcesStart)
  .replace('const LESSONS =', 'globalThis.LESSONS =')
  .replace('const CURRICULUM =', 'globalThis.CURRICULUM =');
const renderStart = source.indexOf('function getPathLessonOrder(subject) {');
const renderEnd = source.indexOf('\n\nfunction renderSubject(subject)', renderStart);
assert.ok(renderStart >= 0 && renderEnd > renderStart, 'curriculum renderer exists');
const renderBlock = source.slice(renderStart, renderEnd).replace('function renderCurriculum', 'globalThis.renderCurriculum = function renderCurriculum');

const context = {
  appData: { lessonDone: [], lessonQuizResults: {} },
  escapeHTML: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;'),
  document: { documentElement: { lang: 'en' } },
  getLanguage: () => 'en',
  getStreak: () => 0,
  LEARNING_PATHS: { korean: { name: 'Korean' }, japanese: { name: 'Japanese' }, programming: { name: 'Programming' } }
};
vm.createContext(context);
vm.runInContext(dataBlock + '\n' + renderBlock, context);

assert.deepEqual(Object.keys(context.CURRICULUM).sort(), ['japanese', 'korean', 'programming', 'school']);
for (const subject of Object.keys(context.LESSONS)) {
  const lessons = context.LESSONS[subject];
  const pathOrder = context.getPathLessonOrder(subject);
  assert.equal(pathOrder.length, lessons.length, `${subject}: path order contains every lesson`);
  assert.equal(new Set(pathOrder).size, lessons.length, `${subject}: path order has no duplicate lessons`);
  const modules = context.CURRICULUM[subject].levels.flatMap(level => level.modules);
  const mapped = modules.flatMap(module => module.lessons || []);
  assert.equal(mapped.length, lessons.length, `${subject}: every available lesson is mapped once`);
  assert.equal(JSON.stringify([...mapped].sort((a,b)=>a-b)), JSON.stringify(lessons.map((_,i)=>i)), `${subject}: no missing or duplicate lesson indexes`);
  const html = context.renderCurriculum(subject, lessons);
  assert.ok(html.includes('COURSE SYLLABUS'), `${subject}: roadmap rendered`);
  assert.ok(!html.includes('undefined'), `${subject}: no undefined labels`);
  assert.equal((html.match(/data-open-lesson=/g) || []).length, lessons.length, `${subject}: every lesson has a launch control`);
  assert.ok(html.includes('Planned'), `${subject}: upcoming modules are clearly labelled`);
  if (subject === 'korean' || subject === 'japanese') {
    assert.ok(html.includes('duo-course-shell') && html.includes('duo-lesson-node') && html.includes('XP'), `${subject}: Duolingo-inspired path renders`);
  }
  if (subject === 'programming') {
    assert.ok(html.includes('coddy-course-shell') && html.includes('Start coding'), 'Programming: Coddy-inspired course workspace renders');
  }
}
context.appData.lessonDone = ['korean_0'];
const nextKorean = context.renderCurriculum('korean', context.LESSONS.korean);
assert.match(nextKorean, /duo-lesson-node is-current[^>]*data-open-lesson="2"/, 'Korean path unlocks the next module node in curriculum order');
console.log(`PASS: language paths and coding-course overview render; ${Object.values(context.LESSONS).reduce((n, list) => n + list.length, 0)} lessons are mapped exactly once and ordered by their curriculum; next-node unlocking works.`);
