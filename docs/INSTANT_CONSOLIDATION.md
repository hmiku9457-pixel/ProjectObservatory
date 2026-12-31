# Instant preparation — consolidated baseline
## Scope and authority
K1–K15 product and design specifications remain authoritative. Local fictional data only; no live GitHub/Supabase/authentication/monitoring, workflows or deployment. Owner-controlled repository publication of preparation files is separate from application integration. No acceptance or release has occurred.
## Inventory by responsibility
- Contract: schemas/project-status.schema.json, core/project-status.ts (generated structural types), contracts.ts; fixtures minimal, orbital-archive, invalid-reference, scenarios.
- Validation: references, date-validation, validation-pipeline. Structural validator injection remains unwired.
- Domain: temporal, attention, operational, monitoring, development, activity, date-view. Presentation and accessibility compose domain data.
- Application: snapshot, snapshot-store, timeout, refresh-coordinator, navigation, demo-auth, preferences.
- Geometry/layout: visual-seed, orbits, hud-layout, geometry, camera-flight, scene-registry.
- Materials: noise, texture-generator, clouds, sky; solar, atmosphere, corona, nebula fragment shaders and sphere/background/billboard vertex shaders.
- Runtime support: animation-controller, quality, render-budgets, resource-pool, performance, design-tokens.
- Quality: load-fixtures, *.test.mjs, check-all.mjs, check-architecture.mjs, benchmark.mjs; visual acceptance and test matrix documents.
All core module names refer to preparation/core unless otherwise indicated. Shader files are in preparation/rendering.
## Current integration status
Refresh coordinator now invokes optional local snapshot store and timeout helper. Presentation composes development, dates and attention. No React/Vite application, WebGL scene, actual schema validator, real adapters or rendered UI exists in this preparation. No tests, benchmarks, shader compilation, TypeScript compilation or browser checks have been executed by Instant. No measured performance or visual parity claims.
## Review findings and limitations
- Date validation now accepts offset timestamp-shaped values; strict timestamp validity and same-day ordering still require review.
- Binding non-event deadlines now remain visible with linked preparations; verify independent obligation versus duplicate cause.
- Review schema/reference/type consistency, monitoring normalization, security and production risk severity, activity completeness and stale failure semantics.
- Validate cloud/noise interfaces, all imports, fixture shapes, shader varyings and material blending.
- Review snapshot restore validation, source removal, timeout cancellation cooperation and persistence failures.
- Review camera interruption continuity, layout collisions, quality oscillation and resource disposal. No context-loss recovery yet.
- Design tokens, budgets, procedural palettes and shader math are provisional; approved visual references must be supplied separately.
## Implementation gate
Read authoritative specifications and ASTRA_IMPLEMENTATION_HANDOFF.md, then run node preparation/check-all.mjs with Node 20+. Fix and document failures before integrating candidates; replace unsuitable modules rather than preserving them for their own sake. Add real schema validation and TypeScript checks, build local application, verify all four views and fallback, run browser/visual/accessibility/performance tests. No automatic acceptance or deployment.
## Historical counts
Previous conversational tally: 88 authored project files including initial eight, 45 code/shader modules, 57 authored tests; not an independently enumerated repository inventory. This consolidation adds one document and updates three existing guides; no code changes or test execution.
