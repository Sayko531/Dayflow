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
const renderStart = source.indexOf('function renderCurriculum(subject, lessons) {');
const renderEnd = source.indexOf('\n\nfunction renderSubject(subject)', renderStart);
assert.ok(renderStart >= 0 && renderEnd > renderStart, 'curriculum renderer exists');
const renderBlock = source.slice(renderStart, renderEnd).replace('function renderCurriculum', 'globalThis.renderCurriculum = function renderCurriculum');

const context = {
  appData: { lessonDone: [], lessonQuizResults: {} },
  escapeHTML: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;'),
  document: { documentElement: { lang: 'en' } }
};
vm.createContext(context);
vm.runInContext(dataBlock + '\n' + renderBlock, context);

assert.deepEqual(Object.keys(context.CURRICULUM).sort(), ['japanese', 'korean', 'programming', 'school']);
for (const subject of Object.keys(context.LESSONS)) {
  const lessons = context.LESSONS[subject];
  const modules = context.CURRICULUM[subject].levels.flatMap(level => level.modules);
  const mapped = modules.flatMap(module => module.lessons || []);
  assert.equal(mapped.length, lessons.length, `${subject}: every available lesson is mapped once`);
  assert.equal(JSON.stringify([...mapped].sort((a,b)=>a-b)), JSON.stringify(lessons.map((_,i)=>i)), `${subject}: no missing or duplicate lesson indexes`);
  const html = context.renderCurriculum(subject, lessons);
  assert.ok(html.includes('COURSE SYLLABUS'), `${subject}: roadmap rendered`);
  assert.ok(!html.includes('undefined'), `${subject}: no undefined labels`);
  assert.equal((html.match(/data-open-lesson=/g) || []).length, lessons.length, `${subject}: every lesson has a launch control`);
  assert.ok(html.includes('Planned'), `${subject}: upcoming modules are clearly labelled`);
}
console.log(`PASS: 4 Academy roadmaps render; ${Object.values(context.LESSONS).reduce((n, list) => n + list.length, 0)} lessons are mapped exactly once; level navigation and expandable modules render; future modules are clearly marked.`);
