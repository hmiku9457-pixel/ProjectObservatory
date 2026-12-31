# Preparation test matrix — expected results, not executed
Use injected clocks and mock adapters. Fixtures are fictional; .invalid URLs must never be probed.
| Case | Expected |
|---|---|
| minimal.json | schema valid; no attention |
| orbital-archive.json | schema and references valid; plan progress 1/2, child and cancelled excluded; accepted finding no alert; target no alert |
| invalid-reference.json | structurally valid, semantic validation fails; retain last good |
| duplicate ID / cycle / two parents | semantic rejection |
| accepted finding without resolution | schema rejection |
| completed parent with open child | semantic rejection |
| unknown optional property | accepted and preserved |
| unsupported major | technical hint, retain last good |
| 23 same category/severity messages | 10+10+1+1+1, counter 23 |
| 16 same category/severity | 10+5+1 |
| distinct category or severity | separate groups |
| same explicit root cause | one message, max severity |
| binding medium obligation at 15/14/7/3/0/-1 Berlin calendar days | info/watch/attention/urgent/critical/critical |
| low impact at 0 days | urgent per agreed modifier |
| fully prepared event | no temporal alert |
| target or informational date | no temporal alert |
| Berlin midnight and March/October DST | calendar-day difference, not elapsed 24h |
| production outage / staging outage | critical / attention |
| failed deployment with healthy website | workflow urgent, health unchanged |
| ambiguous probe | unknown, never definitive outage |
| active freeze after end date | remains active |
| released feature | hidden from outstanding list |
| refresh partial failure | unaffected sources advance, failed source retains last good with stale hint |
| simultaneous refresh | one in-flight acquisition |
| 08:00 Berlin | once per local day; mock clock; no claim of background execution when app closed |
| confirmed private/removal | remove; ambiguous failure retains |
| reorder fixture projects | planet appearance and slots stable |
| click moon | category AND severity filter |
| interrupt flight / Escape | deterministic navigation, no canvas remount required |
| 1/5/8/12/20/25 projects | names visible, no clipped HUDs; fallback if impossible |
| reduced motion / WebGL loss | usable keyboard-accessible fallback |
| offline local run | no external data calls or credentials |

