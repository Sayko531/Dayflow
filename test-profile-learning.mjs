import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const script = fs.readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const css = fs.readFileSync(new URL('./style.css', import.meta.url), 'utf8');
const sw = fs.readFileSync(new URL('./sw.js', import.meta.url), 'utf8');

for (const id of ['profilePage','profileForm','profileNameInput','profileBioInput','profileGoalInput','profileTargetInput','profileAcademyProgress','profileCompletion','profileDailyStudy','profileDailyStudyBar','hubLessonsDone','hubStudyTime','hubQuizAverage','reviewQueuePanel','reviewQueueList','reviewQueueCount','assessmentHistoryPanel','assessmentHistoryList']) {
  assert.ok(html.includes(`id="${id}"`), `missing profile/learning UI element: ${id}`);
}
assert.match(html, /data-page="profile"/, 'profile navigation must be available');
assert.match(script, /profile: \{ name: "", bio: "", goal: "consistency", dailyTarget: 60 \}/, 'fresh installs must receive profile defaults');
assert.match(script, /saved\.profile && typeof saved\.profile === "object"/, 'existing local data must migrate without loss');
assert.match(script, /learningByDate: saved\.learningByDate && typeof saved\.learningByDate === "object"/, 'daily study history must migrate safely');
assert.match(script, /appData\.learningByDate\[dayKey\]/, 'focus timer must record study time by date');
assert.match(script, /function saveStudentProfile\(event\)/, 'profile form save handler must exist');
assert.match(script, /function renderStudentProfile\(\)/, 'profile summary renderer must exist');
assert.match(script, /function bindCurriculumFilters\(\)/, 'academy search and status filters must be wired');
assert.match(script, /data-lesson-status="\$\{status\}"/, 'lesson state must be represented for filters');
assert.match(script, /function renderLearningOverview\(\)/, 'Learning Hub metrics must be rendered');
assert.match(css, /\.profile-layout/, 'responsive profile layout styles must exist');
assert.match(css, /\.curriculum-filter-bar/, 'academy filter styles must exist');
assert.match(sw, /dayflow-shell-v24/, 'PWA cache must be bumped');
assert.match(html, /ai-teacher\.js/, 'AI Teacher frontend must be restored');
assert.match(html, /id="aiTeacherPanel"/, 'AI Teacher panel must be present');
assert.match(script, /savedLessons: Array\.isArray\(saved\.savedLessons\)/, 'saved lessons must migrate safely');
assert.match(script, /function renderSavedLessons\(\)/, 'Learning Hub saved shelf must render');
assert.match(script, /function toggleSavedLesson\(subject, index\)/, 'bookmark action must be wired');
assert.match(script, /function renderReviewQueue\(\)/, 'spaced repetition review queue must render');
assert.match(script, /function renderAssessmentHistory\(\)/, 'recent assessment history must render');
assert.match(script, /appData\.quizAttempts\.slice\(-100\)/, 'quiz attempt history must be bounded');
assert.match(script, /appData\.reviewSchedule\[lessonId\]/, 'quiz results must schedule revision');
console.log('PASS: student profile, local-data migration, saved lessons, Academy syllabus, PWA cache and restored AI Teacher UI.');

// Exercise the actual storage migration without needing a browser runtime.
import vm from 'node:vm';
const loadStart = script.indexOf('function loadData() {');
const loadEnd = script.indexOf('\n\nlet appData = loadData();', loadStart);
assert.ok(loadStart >= 0 && loadEnd > loadStart, 'loadData function must exist');
const loadSource = script.slice(loadStart, loadEnd);
const baseContext = {
  STORAGE_KEY: 'dayflow_data_v1',
  DEFAULT_SETTINGS: { language: 'uz', studyDuration: 60, schoolStart: '11:00', city: 'Tashkent', country: 'Uzbekistan' },
  getDateKey: () => '2026-12-09',
  localStorage: { getItem: () => null }
};
vm.createContext(baseContext);
vm.runInContext(`${loadSource}; globalThis.loadData = loadData;`, baseContext);
const fresh = baseContext.loadData();
assert.deepEqual(JSON.parse(JSON.stringify(fresh.profile)), { name: '', bio: '', goal: 'consistency', dailyTarget: 60 });
assert.deepEqual(JSON.parse(JSON.stringify(fresh.learningByDate)), {});
assert.deepEqual(JSON.parse(JSON.stringify(fresh.savedLessons)), []);
assert.deepEqual(JSON.parse(JSON.stringify(fresh.reviewSchedule)), {});
assert.deepEqual(JSON.parse(JSON.stringify(fresh.quizAttempts)), []);

const oldData = {
  settings: { language: 'en' }, tasks: [{ id: 'keep-me' }], lessonDone: ['korean_0'],
  lessonQuizResults: { korean_0: { score: 80 } }, lessonNotes: { korean_0: 'my note' },
  lessonSteps: { korean_0: [true, false, false] }
};
baseContext.localStorage.getItem = () => JSON.stringify(oldData);
const migrated = baseContext.loadData();
assert.equal(migrated.tasks[0].id, 'keep-me', 'migration must preserve existing tasks');
assert.deepEqual(JSON.parse(JSON.stringify(migrated.lessonDone)), ['korean_0']);
assert.equal(migrated.lessonNotes.korean_0, 'my note');
assert.deepEqual(JSON.parse(JSON.stringify(migrated.profile)), { name: '', bio: '', goal: 'consistency', dailyTarget: 60 });
assert.deepEqual(JSON.parse(JSON.stringify(migrated.learningByDate)), {});
assert.deepEqual(JSON.parse(JSON.stringify(migrated.savedLessons)), []);
assert.deepEqual(JSON.parse(JSON.stringify(migrated.reviewSchedule)), {});
assert.deepEqual(JSON.parse(JSON.stringify(migrated.quizAttempts)), []);
console.log('PASS: actual loadData migration adds profile, daily study history and saved lessons while preserving existing learning and planner records.');
