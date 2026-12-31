# Implementation brief — first functional draft

## Binding scope override — isolated external draft
The external implementation is strictly local and offline-capable, using entirely fictional fixture data. No GitHub account/repository access (including browsing other public repositories), no GitHub API calls, no Supabase SDK/API/project/database access, no real authentication, no external monitoring probes, no deployment, no workflows, no credentials. Supply source as a local folder/archive; owner alone imports changes into GitHub. Use provider-neutral interfaces and in-memory/local mock adapters; simulate refresh, failures, timestamps, auth and monitoring. Real integration is a separate owner-controlled future phase. References to live architecture below describe future intent only and are not authorization or requirements for this draft. Do not request access. No real project names, identifiers or infrastructure details in fixtures.

Implement the agreed product as a coherent first draft, not a minimal mockup. No deadline or imposed development package schedule. Read all specifications and AGENTS.md. Independently resolve reversible technical details, record assumptions and deviations; ask owner before material scope changes, external writes, shared infrastructure provisioning or deployment. Do not modify monitored repos. Never commit secrets.
## Suggested implementation order (not a binding schedule)
1. Establish typed domain model, formal v1 schema, validation, deterministic engines and fixtures.
2. Build snapshot/acquisition/auth interfaces and test with mocks; verify GitHub/Supabase permissions, limits, SSRF controls and shared schema isolation before authorized live integration.
3. Build real 3D scene, stable planets/orbits/moons, HUD collision handling, camera navigation and four views; implement adaptive quality and accessible fallback.
4. Integrate mock adapters, simulated daily/manual refresh and cached state locally. Verify end-to-end behavior without external services. Live integration is excluded.
## Acceptance checks
- Public owner repos with valid status discovered; private/absent excluded; invalid/failed sources preserve last good and show technical hints; partial failures independent.
- Schema, reference integrity, nested packages, cancelled denominator, release/acceptance, temporal boundaries/DST, finding/decision rules, severity, dedup and moon counts covered by deterministic tests.
- Login restricts all data and refresh endpoints to authorized owner; secrets server-only; RLS, URL/redirect/DNS protection, rate limits and shared isolation verified.
- GitHub commit/release/workflow/deployment and website/DB instance state accurate, stale/unknown distinguished, workflow failure not outage; daily 08:00 Berlin and manual refresh all, atomic snapshots.
- Four views, real 3D, approved visual direction, always-visible names, nonclickable counters, sun dates, planet/HUD detail, moon message focus, no extra views; no percentage progress.
- Test layout at varied viewport sizes and project counts, keyboard/reduced motion, context loss, missing assets, session expiry, backend failure; measure FPS and resource use rather than claiming targets.
- No project editing, automatic repairs, task board, AI scoring, notifications or private repos.
## Handoff report
List changed files, architectural decisions, tests and actual results, unresolved risks, setup/permissions, visual screenshots and deviations. Distinguish implemented, mocked and verified live. First draft is subject to owner review, not automatic acceptance. Update PROJECT_STATUS.json according to AGENTS.md. Original approved design images must be supplied for final visual comparison.
