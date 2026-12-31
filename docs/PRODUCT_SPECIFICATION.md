# Project Observatory — Concept Draft 1

## Binding scope override — isolated external draft
The external implementation is strictly local and offline-capable, using entirely fictional fixture data. No GitHub account/repository access (including browsing other public repositories), no GitHub API calls, no Supabase SDK/API/project/database access, no real authentication, no external monitoring probes, no deployment, no workflows, no credentials. Supply source as a local folder/archive; owner alone imports changes into GitHub. Use provider-neutral interfaces and in-memory/local mock adapters; simulate refresh, failures, timestamps, auth and monitoring. Real integration is a separate owner-controlled future phase. References to live architecture below describe future intent only and are not authorization or requirements for this draft. Do not request access. No real project names, identifiers or infrastructure details in fixtures.

Status: concept consolidated; implementation not started. No deadline. This is a personal, read-only observatory, not a project management system. German or English content is acceptable; technical identifiers are English.

## K1 — Project model
Discover public repositories of the owner's GitHub account automatically; include only repositories with root PROJECT_STATUS.json. One repository = one project; no grouping, private repositories or repository-less projects. Environments belong to the project. Separate lifecycle, development activity, operational health, attention and planning commitment. Hide empty sections. History is secondary; derive from existing releases and milestones where useful.
## K2 — Attention
Show operational disruptions, workflow failures, binding time obligations, unresolved findings and blockers. Impact and urgency are distinct. A project inherits its highest relevant severity, not an average. No inactivity warnings, no productivity score, no warning for ideas or uncommitted plans merely existing. Only blocking unresolved decisions alert. Fully prepared events remain informational.
## K3 — Ideas, features, findings
Ideas are distinct from concrete features. No catalog of existing features; released features disappear from outstanding lists. Retain findings including accepted and dismissed ones for later pattern analysis. Relationships are optional and explicit.
## K4 — Development
Support standalone features/packages, plans with packages, nested packages and parallel plans. A goal and/or binding date determines commitment; neither means uncommitted. No imposed deadlines. Progress is one segment per non-cancelled top-level package, green only on completion; show counts, not percentages or weights. Child completion does not automatically accept parent or plan. Completed means explicitly accepted; deployment alone is insufficient. Hide completed/cancelled plans and standalone packages; retain underlying references as necessary.
## K5 — Dates
Deadline, target, event, milestone, development period, maintenance. No recurring user tasks. Same lead-time rules across projects. Hide fulfilled/cancelled dates and past informational dates; retain unresolved overdue obligations. Preparations are concrete event obligations, not a generic task manager. Cross-project dates accessible via sun only; no separate milestone panel.
## K6 — Technical signals
GitHub latest commit, release, configured workflow and deployment information; no PR/issue dashboard or statistics. Websites online/offline/unknown/not checked; Supabase instance active/inactive/unknown/not checked, not query health. Distinguish environments; workflow failure is not proof of outage. Subsequent successful relevant run clears failure.
## K7 — Refresh
Immediately show last snapshot with freshness and update indicator. Manual refresh all; scheduled daily 08:00 Europe/Berlin including DST even when browser closed. No forced fetch on every page load. Preserve last known good data on failure, mark stale/unknown. Invalid project file is a technical hint, not a moon. Confirmed file removal/private repo excludes project; transient errors do not.
## K8 — Source contract
One root PROJECT_STATUS.json per repository; schema version, short titles/summaries/links, English camelCase keys, content language unrestricted. Repository name from GitHub. No redundant automatic data or secrets. See DATA_MODEL.md.
## K9 — Agent maintenance
Agents update at meaningful completed work sections, not every edit. May record ideas/findings and factual progress; no autonomous approval, acceptance, binding deadline changes or freeze lifting. During freeze metadata edits only if explicitly permitted and trigger neither deployment nor any workflow. No separate validation workflow. Integrate monitored repos individually later with owner approval. See AGENTS.md.
## K10 — Architecture
GitHub Pages frontend; Supabase Edge Functions, PostgreSQL snapshot cache, Cron and Auth. Share existing owner-controlled backend project with isolated schema/access rules; no new Supabase project. Read-only external access, no automatic repair or reactivation. Only owner's GitHub account. Observatory itself is included as a planet. See ARCHITECTURE.md.
## K11 — Experience
Four views: login, universe, planetary inspection, dates/deadlines. Photorealistic 3D solar system, natural planets, moons encode messages, connected glass HUDs, central sun opens dates. Counters informational only; no separate cross-project messages or development page. See DESIGN_SPECIFICATION.md.
## K12 — Processing and governance
Deterministic discovery, acquisition, validation, normalization, health, temporal, development, attention, snapshot and presentation stages. No AI API for scoring. Preserve last good data, deduplicate alerts, group moons by category/severity in denominations 10/5/1. Repository-local stable IDs; schema and referential validation. See DATA_MODEL.md and AGENTS.md.
## K13 — Rendering
React/TypeScript/Vite, Three.js and React Three Fiber, GLSL, HTML/CSS HUD. Real 3D, fixed overview camera, deterministic planets, adaptive quality, animated navigation, collision-aware labels, accessible 2D fallback. See DESIGN_SPECIFICATION.md.
## K14 — Security and operations
Forced authentication, authorized owner only, server-side secrets, least privilege, RLS plus backend authorization, SSRF protection, bounded untrusted inputs, rate-limited refresh. Shared infrastructure is not full isolation. No historical monitoring warehouse; current snapshot/last good data, short operational logs, stable visual slots. See ARCHITECTURE.md.
## K15 — First implemented draft
Include all central functions, not an artificially tiny MVP. Quality over speed, iterative refinement after first draft, no delivery deadline. No editing, Kanban, notifications, automated repair, private repositories, AI scoring or extra cross-project views. Acceptance criteria in IMPLEMENTATION_BRIEF.md. Visual fidelity, performance, API permissions and shared resource limits require practical verification.
