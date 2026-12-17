import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const start = source.indexOf('function getCodeChallenge(index) {');
const end = source.indexOf('\n\nfunction bindCodeWorkspace', start);
assert.ok(start >= 0 && end > start, 'coding challenge definitions exist');
const context = {
  localStorage: { getItem: () => null },
  getLanguage: () => 'en',
  escapeHTML: value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
};
vm.createContext(context);
vm.runInContext(source.slice(start, end), context);
const samples = [
  { html: '<main><h1>Hello</h1><p>Text</p></main>', css: '', js: '' },
  { html: '<article class="card"><h1>My profile</h1><p>Text</p></article>', css: '.card { background: white; border-radius: 12px; padding: 20px; }', js: '' },
  { html: '', css: '', js: "const greeting = 'Hello'; console.log(greeting);" },
  { html: '', css: '', js: "function getStatus(score) { if (score >= 70) return 'Passed'; else return 'Keep practising'; }" },
  { html: '', css: '', js: 'function findLargest(numbers) { let largest = numbers[0]; for (const number of numbers) { if (number > largest) largest = number; } return largest; }' },
  { html: '', css: '.row { display: flex; gap: 12px; }', js: '' },
  { html: '', css: '', js: "button.addEventListener('click', () => { message.textContent = 'Hello'; });" },
  { html: '', css: '', js: 'function calculateTotal(price, quantity) { const total = price * quantity; return total; }' }
];
for (let i = 0; i < samples.length; i++) {
  const challenge = context.getCodeChallenge(i);
  assert.equal(challenge.check(samples[i]), true, `challenge ${i + 1} accepts a valid solution`);
  assert.equal(challenge.check({ html: '', css: '', js: '' }), false, `challenge ${i + 1} rejects an empty solution`);
}
assert.match(source, /sandbox="allow-scripts"/, 'live preview runs in a sandbox');
assert.doesNotMatch(source, /sandbox="[^"]*allow-same-origin/, 'preview does not share the parent origin');
for (const tab of ['html', 'css', 'js']) assert.match(source, new RegExp(`data-code-tab="${tab}"`), `${tab} editor tab exists`);
const jsWorkspace = context.renderCodeWorkspace('programming', 2);
assert.match(jsWorkspace, /data-default-tab="js"/, 'JavaScript lesson opens on its JavaScript tab');
assert.match(jsWorkspace, /id="coddyPreview"/, 'coding workspace renders the preview iframe');
assert.match(jsWorkspace, /id="coddyCheckButton"/, 'coding workspace renders automatic checks');
assert.match(jsWorkspace, /id="coddyLineNumbers"/, 'coding editor renders line numbers');
assert.match(source, /dayflow_code_\$\{subject\}_\$\{index\}/, 'coding drafts persist per lesson');
assert.match(source, /dayflow-code-output/, 'console output is returned to the workspace');
assert.match(source, /2000\)/, 'preview has a short execution time limit');
assert.match(source, /event\.key === "Tab"/, 'editor supports indentation with Tab');
assert.match(source, /event\.key === "Enter"/, 'editor supports Ctrl+Enter to run code');
console.log('PASS: 8 lesson-aligned coding challenges accept valid solutions and reject empty code; HTML/CSS/JS tabs, line numbers, saved drafts, sandboxed preview, console bridge and run time limit are present.');
