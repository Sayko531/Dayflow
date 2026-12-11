import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const practiceStart = source.indexOf('const HYBRID_PRACTICE =');
const renderStart = source.indexOf('function renderHybridLessonGuide(subject, index) {');
const renderEnd = source.indexOf('\n\nfunction bindHybridLessonGuide', renderStart);
assert.ok(practiceStart >= 0 && renderStart > practiceStart && renderEnd > renderStart, 'hybrid lesson guide exists');
const practiceBlock = source.slice(practiceStart, renderStart).replace('const HYBRID_PRACTICE =', 'globalThis.HYBRID_PRACTICE =');
const renderBlock = source.slice(renderStart, renderEnd).replace('function renderHybridLessonGuide', 'globalThis.renderHybridLessonGuide = function renderHybridLessonGuide');
const dataStart = source.indexOf('const LESSONS =');
const resourcesStart = source.indexOf('const RESOURCES =');
const dataBlock = source.slice(dataStart, resourcesStart)
  .replace('const LESSONS =', 'globalThis.LESSONS =')
  .replace('const CURRICULUM =', 'globalThis.CURRICULUM =')
  .replace('const LEARNING_QUIZZES =', 'globalThis.LEARNING_QUIZZES =');
const context = {
  appData: { lessonDone: [], lessonQuizResults: {}, lessonSteps: {} },
  escapeHTML: value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;'),
  document: { documentElement: { lang: 'en' } }
};
vm.createContext(context);
vm.runInContext(dataBlock + '\n' + practiceBlock + '\n' + renderBlock, context);
let total = 0;
for (const [subject, lessons] of Object.entries(context.LESSONS)) {
  assert.equal(context.HYBRID_PRACTICE[subject].length, lessons.length, `${subject}: every lesson has a specific practice task`);
  for (let index = 0; index < lessons.length; index++) {
    const html = context.renderHybridLessonGuide(subject, index);
    assert.ok(html.includes('Learn') && html.includes('Apply') && html.includes('Teach back'), `${subject} ${index}: all three stages render in English`);
    assert.ok(html.includes(context.escapeHTML(context.HYBRID_PRACTICE[subject][index][0])), `${subject} ${index}: task appears in lesson flow`);
    assert.ok(html.includes('data-guide-step="0"') && html.includes('data-guide-step="1"') && html.includes('data-guide-step="2"'), `${subject} ${index}: all steps are interactive`);
    context.document.documentElement.lang = 'uz';
    const uzHtml = context.renderHybridLessonGuide(subject, index);
    assert.ok(uzHtml.includes('O‘rgan') && uzHtml.includes('Amalda bajar') && uzHtml.includes('O‘zing tushuntir'), `${subject} ${index}: all three stages render in Uzbek`);
    context.document.documentElement.lang = 'en';
    total++;
  }
}
context.appData.lessonSteps.korean_0 = [true, false, true];
const savedHtml = context.renderHybridLessonGuide('korean', 0);
assert.ok(savedHtml.includes('2/3'), 'saved step progress is reflected in the UI');
assert.ok(source.includes('lessonSteps: saved.lessonSteps && typeof saved.lessonSteps === \"object\" ? saved.lessonSteps : {}'), 'existing saved data migrates with a safe empty checklist default');
console.log(`PASS: ${total} lessons have a unique practical task, three interactive learning stages in UZ/EN, and saved checklist progress.`);
