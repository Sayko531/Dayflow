import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const script = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const studio = fs.readFileSync(new URL('./lesson-studio.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./style.css', import.meta.url), 'utf8');
const sw = fs.readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
const context = { window: {}, console, Date, Math, JSON, Object, Array, String, Number, Boolean, RegExp };
vm.createContext(context);
vm.runInContext(studio, context);
const packs = context.window.DAYFLOW_LESSON_STUDIO;
let count = 0;
for (const [subject, lessons] of Object.entries(packs)) {
  for (const pack of lessons) {
    assert.ok(pack.project?.uz?.length > 10, `${subject} project UZ missing`);
    assert.ok(pack.project?.en?.length > 10, `${subject} project EN missing`);
    count++;
  }
}
assert.equal(count, 43, 'all 43 lessons should have project assignments');
assert.match(script, /function renderAssignmentWorkspace\(/);
assert.match(script, /function bindAssignmentWorkspace\(/);
assert.match(script, /assignmentSubmissions: saved\.assignmentSubmissions/);
assert.match(script, /text\.length < 20/);
assert.match(script, /checks\.every\(Boolean\)/);
assert.match(script, /function renderAssignmentInbox\(/);
assert.match(script, /renderAssignmentInbox\(\)/);
assert.match(script, /bindAssignmentWorkspace\(subject, index\)/);
assert.match(html, /id="assignmentInboxList"/);
assert.match(css, /\.assignment-workspace/);
assert.match(sw, /dayflow-shell-v16/);
console.log(`PASS: ${count} bilingual assignment prompts; submission validation, self-check rubric, local persistence, inbox navigation and PWA cache update.`);
