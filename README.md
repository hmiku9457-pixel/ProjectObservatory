# Project Observatory

## Binding scope override — isolated external draft
The external implementation is strictly local and offline-capable, using entirely fictional fixture data. No GitHub account/repository access (including browsing other public repositories), no GitHub API calls, no Supabase SDK/API/project/database access, no real authentication, no external monitoring probes, no deployment, no workflows, no credentials. Supply source as a local folder/archive; owner alone imports changes into GitHub. Use provider-neutral interfaces and in-memory/local mock adapters; simulate refresh, failures, timestamps, auth and monitoring. Real integration is a separate owner-controlled future phase. References to live architecture below describe future intent only and are not authorization or requirements for this draft. Do not request access. No real project names, identifiers or infrastructure details in fixtures.


Personal project monitoring in an interactive 3D universe.

**Concept Draft 1 — documentation prepared; implementation not started.**

A local demonstration of a future private-access, read-only observatory for public GitHub repositories with a standardized project status file. Projects appear as planets, messages as moons, and the sun opens dates and deadlines. No project management or automatic repairs.

## Documentation
- [Product specification K1–K15](docs/PRODUCT_SPECIFICATION.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Data model and processing rules](docs/DATA_MODEL.md)
- [Design specification](docs/DESIGN_SPECIFICATION.md)
- [Implementation brief and acceptance criteria](docs/IMPLEMENTATION_BRIEF.md)
- [Agent instructions](AGENTS.md)
- [Project status](PROJECT_STATUS.json)

No implementation deadline. No application code, workflows, deployment or infrastructure provisioned at this stage. Original approved visual references still need to be supplied. Public repository: never commit credentials or private project data.
