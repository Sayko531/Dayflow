# DAYFLOW AI Teacher — Cloudflare Workers AI only

This Worker powers the four subject-scoped DAYFLOW AI Teachers. It uses **one Cloudflare Workers AI model only**: `@cf/zai-org/glm-4.7-flash`.

## Cost and account safety

- Use a **Cloudflare Workers Free** account only. Do not select Workers Paid, add a payment method, or enable billing for this project.
- Cloudflare currently documents 10,000 free Workers AI Neurons per day. On Workers Free, requests stop when the allowance is exhausted; this Worker returns a temporary-unavailable message and does not try a paid provider. See [Cloudflare Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/).
- The selected GLM-4.7-Flash model is listed among models available on Workers Free. See [Cloudflare's Workers AI model availability update](https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/).
- No OpenRouter key or other provider secret is required. No API key belongs in browser files or this repository.
- A parent/guardian should manage the Cloudflare account and approve deployment. Never share passwords or tokens in ChatGPT.

## Deploy

1. Open a terminal in this `worker` folder.
2. Make sure Node.js is installed. Wrangler can be run with `npx`.
3. Edit `wrangler.toml` and set `ALLOWED_ORIGINS` to the exact public DAYFLOW origin (scheme + hostname, no trailing slash). For example, `https://your-dayflow.pages.dev`. Keep localhost origins only if you use them for local development.
4. With a parent/guardian managing the account, run:

   ```bash
   npx wrangler login
   npx wrangler deploy
   ```

5. Wrangler prints a URL similar to `https://dayflow-ai-teacher.<your-subdomain>.workers.dev`.
6. In the project root, open `ai-config.js` and set `endpoint` to that exact URL plus `/` only if your deployment expects it. The current Worker accepts POST requests at its root URL, so the URL alone is enough.
7. Publish the updated DAYFLOW static site. Open an Academy, send a lesson-related question, and verify a real response.

Cloudflare's official deployment guide: [Deploy a Worker with Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/workers/).

## Guardrails and limits

- Only `korean`, `japanese`, `programming`, and `school` subject IDs are accepted.
- Each subject has a fixed system instruction and a topic check; off-topic questions are redirected before model invocation.
- Request body, question length, history length, output token count, CORS origin, and a prototype per-IP request throttle are limited.
- The in-memory throttle is a prototype control, not durable abuse prevention. Before sharing the Worker publicly, add a durable Cloudflare rate-limit mechanism and test it.
- The Worker does not bypass Cloudflare's daily free AI allowance. If it is exhausted, wait for the reset; do not upgrade the account.
- Chat history is held in page memory only. The current lesson excerpt and recent chat are sent to Cloudflare to generate answers. Add a clear privacy notice before inviting other users.

## Tests

Run `node test-ai-worker.mjs` from this directory. The tests mock the Workers AI binding; they do not deploy the Worker or consume live AI quota.
