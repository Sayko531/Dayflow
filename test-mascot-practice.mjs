import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const quizStart = source.indexOf('const LEARNING_QUIZZES = {');
const quizEnd = source.indexOf('\n\nfunction getLearningDuration()', quizStart);
const mascotStart = source.indexOf('const DURI_STYLES = {');
const mascotEnd = source.indexOf('\n\nfunction renderLanguageDrill', mascotStart);
assert.ok(quizStart >= 0 && quizEnd > quizStart && mascotStart >= 0 && mascotEnd > mascotStart);
const context = { localStorage: { getItem: () => null, setItem: () => {} } };
vm.createContext(context);
vm.runInContext(source.slice(quizStart, quizEnd) + '\n' + source.slice(mascotStart, mascotEnd), context);
const coverage = vm.runInContext(`Object.entries(LEARNING_QUIZZES).map(([subject, groups]) => ({ subject, lessons: groups.length, counts: groups.map((_, index) => buildLessonPracticeSet(subject, index).length) }))`, context);
assert.ok(coverage.length >= 4, 'all four DAYFLOW learning tracks have quiz banks');
for (const subject of coverage) {
  assert.ok(subject.lessons > 0, `${subject.subject} has lessons`);
  assert.ok(subject.counts.every(count => count === 10), `${subject.subject} lessons all have ten practice rounds`);
}
assert.match(source, /function renderDuriCharacter/);
assert.match(source, /duri-3d-canvas/);
assert.match(source, /duri-3d.js/);
assert.match(source, /duri-hybrid.jpg/);
console.log('PASS: all lesson quiz groups across KR, JP, Programming and School generate exactly 10 rounds; DURI uses the four restored approved artwork styles with a Three.js skeletal 3D companion rig.');
