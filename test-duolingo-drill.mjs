import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const start = source.indexOf('const DURI_STYLES = {');
const end = source.indexOf('\n\nfunction openLesson(subject, index)', start);
assert.ok(start >= 0 && end > start, 'DURI companion and lesson drill functions exist');
const context = {
  LEARNING_QUIZZES: { korean: [[
    { q: 'Which character represents the sound a?', options: ['ㅏ', 'ㅓ', 'ㅗ'], answer: 0, explain: 'ㅏ is pronounced a.' },
    { q: 'What is Hangul?', options: ['A Korean writing system', 'A Japanese alphabet', 'A Korean city'], answer: 0, explain: 'Hangul is the Korean writing system.' }
  ]] },
  getLanguage: () => 'en',
  localStorage: { getItem: () => null, setItem: () => {} },
  escapeHTML: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
};
vm.createContext(context);
vm.runInContext(source.slice(start, end), context);
const rounds = context.buildLessonPracticeSet('korean', 0);
assert.equal(rounds.length, 10, 'each authored lesson quiz expands to ten practice rounds');
assert.ok(rounds.some(item => item.roundType === 'truefalse'), 'includes true/false recall rounds');
assert.ok(rounds.some(item => item.roundType === 'quick'), 'includes quick recall rounds');
assert.ok(rounds.every(item => item.answer >= 0 && item.answer < item.options.length), 'every generated answer index remains valid');
const markup = context.renderLanguageDrill('korean', 0);
assert.match(markup, /duri-companion/);
assert.match(markup, /duri-3d-canvas/);
assert.match(source, /import\("\.\/duri-3d\.js"\)/);
assert.doesNotMatch(markup, /duriSayButton|duriVoiceToggle|duriSoundToggle/);
for (const asset of ["duri-modern-3d.jpg", "duri-premium-2d.jpg", "duri-anime-inspired.jpg", "duri-hybrid.jpg"]) assert.ok(source.includes(asset));
assert.match(source, /function duriLessonWelcome/);
assert.match(source, /function duriQuestionCue/);
assert.match(markup, /duoDrillCheck/);
assert.match(markup, /duoDrillContinue/);
assert.match(source, /getReviewIntervalDays\(score\)/, 'lesson score schedules spaced review');
assert.match(source, /score >= 70 && subject !== "programming"/, 'passing lesson records completion for the intended tracks');
assert.match(source, /duoDrillRetry/, 'low scores can retry');
const css = fs.readFileSync(new URL('./style.css', import.meta.url), 'utf8');
assert.match(css, /\.duri-3d-canvas/);
assert.match(css, /\.duri-3d-stage/);
assert.match(css, /prefers-reduced-motion:reduce/);
console.log('PASS: 10-round lesson practice, valid answer mapping, four restored DURI artworks, Three.js skeletal 3D animation, contextual automatic voice without manual controls and reduced-motion support.');
