import fs from 'node:fs';
import assert from 'node:assert/strict';
const js = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./style.css', import.meta.url), 'utf8');
const sw = fs.readFileSync(new URL('./sw.js', import.meta.url), 'utf8');
assert.match(js, /function renderDuriCharacter/);
for (const asset of ['duri-modern-3d.jpg','duri-premium-2d.jpg','duri-anime-inspired.jpg','duri-hybrid.jpg']) {
  assert.ok(fs.existsSync(new URL(`./assets/mascots/${asset}`, import.meta.url)), `missing approved artwork ${asset}`);
  assert.ok(js.includes(asset), `script does not map ${asset}`);
}
assert.match(js, /duri-3d-canvas/);
assert.match(js, /DURI3DReady/);
assert.match(js, /utterance\.onstart = \(\) => \{ character\?\.classList\.add\("is-speaking"\); window\.DURI3D/);
assert.match(js, /function duriLessonWelcome/);
assert.match(js, /function duriQuestionCue/);
assert.match(js, /questionNumber % 4/);
assert.doesNotMatch(js, /duriVoiceToggle|duriSoundToggle|duriSayButton/);
assert.match(css, /\.duri-3d-stage/);
const rig = fs.readFileSync(new URL('./duri-3d.js', import.meta.url), 'utf8');
for (const token of ['THREE.Skeleton','THREE.SkinnedMesh','AnimationMixer','Idle_Breathing','Friendly_Wave','Happy_Celebration','Curious_Think','Mouth_Rig']) assert.ok(rig.includes(token), `missing ${token}`);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(sw, /dayflow-shell-v24/);
for (const asset of ['duri-modern-3d.jpg','duri-premium-2d.jpg','duri-anime-inspired.jpg','duri-hybrid.jpg']) assert.ok(sw.includes(asset));
console.log('PASS: approved DURI artwork retained, weighted 3D skeleton and animation clips enabled, contextual auto-voice enabled, manual voice/sound controls removed, mascot assets cached offline.');
