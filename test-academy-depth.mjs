import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const script = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const lessonStart = script.indexOf('const LESSONS =');
const lessonEnd = script.indexOf('const RESOURCES =', lessonStart);
const quizStart = script.indexOf('const LEARNING_QUIZZES =');
const quizEnd = script.indexOf('function getLearningDuration()', quizStart);
assert.ok(lessonStart >= 0 && lessonEnd > lessonStart, 'lesson and curriculum data must exist');
assert.ok(quizStart >= 0 && quizEnd > quizStart, 'quiz data and merge step must exist');
const lessonSource = script.slice(lessonStart, lessonEnd)
  .replace('const LESSONS =', 'globalThis.LESSONS =')
  .replace('const CURRICULUM =', 'globalThis.CURRICULUM =');
const quizSource = script.slice(quizStart, quizEnd)
  .replace('const LEARNING_QUIZZES =', 'globalThis.LEARNING_QUIZZES =');
const context = {};
vm.createContext(context);
vm.runInContext(lessonSource + '\n' + quizSource, context);
const total = Object.values(context.LESSONS).reduce((sum, list) => sum + list.length, 0);
assert.equal(total, 43, 'There must be 43 available lessons');
assert.equal(context.LESSONS.school.length, 15, 'School / Dongseo must have 15 available lessons');
for (const [subject, lessons] of Object.entries(context.LESSONS)) {
  assert.equal(context.LEARNING_QUIZZES[subject].length, lessons.length, `${subject}: every lesson has a quiz`);
  for (const [index, questions] of context.LEARNING_QUIZZES[subject].entries()) {
    assert.ok(questions.length >= 2, `${subject}[${index}] must have at least two questions`);
    for (const question of questions) {
      assert.ok(question.q && question.explain, `${subject}[${index}] question must include an explanation`);
      assert.ok(question.options.length >= 3, `${subject}[${index}] question must have at least three choices`);
      assert.ok(question.answer >= 0 && question.answer < question.options.length, `${subject}[${index}] answer index must be valid`);
    }
  }
  const mapped = context.CURRICULUM[subject].levels.flatMap(level => level.modules).flatMap(module => module.lessons || []);
  assert.equal(mapped.length, lessons.length, `${subject}: each lesson belongs to exactly one available module`);
  assert.equal(new Set(mapped).size, lessons.length, `${subject}: no lesson is mapped twice`);
}
console.log(`PASS: ${total} lessons have complete module mapping and quiz coverage; School / Dongseo expanded to 15 lessons across five core subjects.`);


// Spaced-repetition interval policy: weaker results return sooner.
const intervalStart = script.indexOf('function getReviewIntervalDays(score) {');
const intervalEnd = script.indexOf('\n}', intervalStart) + 2;
assert.ok(intervalStart >= 0 && intervalEnd > intervalStart, 'review interval helper must exist');
const intervalContext = {};
vm.createContext(intervalContext);
vm.runInContext(script.slice(intervalStart, intervalEnd) + '\nglobalThis.getReviewIntervalDays = getReviewIntervalDays;', intervalContext);
assert.equal(intervalContext.getReviewIntervalDays(0), 1);
assert.equal(intervalContext.getReviewIntervalDays(69), 1);
assert.equal(intervalContext.getReviewIntervalDays(70), 3);
assert.equal(intervalContext.getReviewIntervalDays(84), 3);
assert.equal(intervalContext.getReviewIntervalDays(85), 7);
assert.equal(intervalContext.getReviewIntervalDays(100), 7);
console.log('PASS: spaced-repetition intervals prioritize weaker quiz results (1 / 3 / 7 days).');
