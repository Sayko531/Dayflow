import assert from 'node:assert/strict';
import worker, { isOnTopic } from './ai-worker.mjs';

const checks = [
  ['korean', 'Explain Hangul vowels', true],
  ['korean', 'Who won the football match?', false],
  ['japanese', 'What is Hiragana?', true],
  ['japanese', 'Tell me about cars', false],
  ['programming', 'How do I use CSS Flexbox?', true],
  ['programming', 'What is the capital of France?', false],
  ['school', 'Solve this algebra equation', true],
  ['school', 'Who is a famous singer?', false],
  ['korean', 'Explain this', true, 'Hangul vowels', 'The current lesson covers Hangul vowels'],
  ['korean', 'How can I become famous?', false, 'Hangul vowels', 'The current lesson covers Hangul vowels'],
  ['unknown', 'Explain Hangul', false]
];
for (const [subject, question, expected, title = '', context = ''] of checks) {
  assert.equal(isOnTopic(subject, question, title, context), expected, `${subject}: ${question}`);
}

const origin = 'https://dayflow.example';
let selectedModel = '';
const env = {
  ALLOWED_ORIGINS: origin,
  AI: { run: async (model, input) => { selectedModel = model; assert.equal(input.max_tokens, 420); return { response: `Mock tutor answer for ${input.messages.at(-1).content}` }; } }
};
const headers = { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.44' };
const good = await worker.fetch(new Request('https://worker.example/chat', {
  method: 'POST', headers,
  body: JSON.stringify({ subject: 'programming', language: 'en', lesson: {}, messages: [{ role: 'user', content: 'How do I use CSS Flexbox?' }] })
}), env);
assert.equal(good.status, 200);
const goodPayload = await good.json();
assert.match(goodPayload.answer, /Mock tutor answer/);
assert.equal(goodPayload.provider, 'cloudflare-workers-ai');
assert.equal(selectedModel, '@cf/zai-org/glm-4.7-flash');

let called = false;
const offTopic = await worker.fetch(new Request('https://worker.example/chat', {
  method: 'POST', headers: { ...headers, 'CF-Connecting-IP': '198.51.100.45' },
  body: JSON.stringify({ subject: 'korean', language: 'en', lesson: {}, messages: [{ role: 'user', content: 'Who won the football match?' }] })
}), { ...env, AI: { run: async () => { called = true; return { response: 'should not run' }; } } });
assert.equal(offTopic.status, 200);
assert.equal((await offTopic.json()).blockedOffTopic, true);
assert.equal(called, false);

const deniedOrigin = await worker.fetch(new Request('https://worker.example/chat', {
  method: 'POST', headers: { ...headers, Origin: 'https://evil.example', 'CF-Connecting-IP': '198.51.100.46' }, body: '{}'
}), env);
assert.equal(deniedOrigin.status, 403);

// A missing or exhausted Workers AI binding must fail closed: no paid/external fallback.
const noAI = await worker.fetch(new Request('https://worker.example/chat', {
  method: 'POST', headers: { ...headers, 'CF-Connecting-IP': '198.51.100.47' },
  body: JSON.stringify({ subject: 'japanese', language: 'uz', lesson: {}, messages: [{ role: 'user', content: 'What is Hiragana?' }] })
}), { ALLOWED_ORIGINS: origin });
assert.equal(noAI.status, 503);
assert.equal((await noAI.json()).code, 'FREE_AI_UNAVAILABLE');

// Prototype per-IP throttle rejects the 13th request in one minute.
let throttleStatus = 0;
for (let i = 0; i < 13; i++) {
  const response = await worker.fetch(new Request('https://worker.example/chat', {
    method: 'POST', headers: { ...headers, 'CF-Connecting-IP': '198.51.100.60' },
    body: JSON.stringify({ subject: 'korean', language: 'en', lesson: {}, messages: [{ role: 'user', content: 'Explain Hangul vowels' }] })
  }), env);
  throttleStatus = response.status;
}
assert.equal(throttleStatus, 429);

const source = await (await import('node:fs/promises')).readFile(new URL('./ai-worker.mjs', import.meta.url), 'utf8');
assert.doesNotMatch(source, /openrouter|OPENROUTER_API_KEY|runOpenRouter/i);
console.log(`PASS: ${checks.length} topic checks + GLM-4.7-Flash Workers AI + off-topic block + CORS + free-quota fail-closed + no paid fallback + prototype rate limit.`);
