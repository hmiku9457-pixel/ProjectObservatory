# Draft implementation clarifications
These are reversible preparation decisions; validate during implementation.
- Use Draft 2020-12 schema in schemas/; enable format assertions. Schema checks shape, separate semantic pass checks global IDs (including monitoring), references, cycles, parents, periods and completion consistency. Unknown optional properties preserved. v1.0 only currently supported; future minor compatibility requires explicit policy.
- Date-only values use Europe/Berlin calendar dates. Offset timestamps convert to Berlin date for urgency; compare calendar ordinals, not milliseconds divided by 24h. Daily mock refresh once per Berlin date at/after 08:00 while running; catch up on next launch, no background guarantee in offline browser.
- Plan blockerIds supported, same references as packages. Unresolved blocking decision defaults attention; explicit linked binding obligation may increase urgency, dedup only explicit same cause. Blocked without valid blocker is technical hint, not invented alert.
- Workflow selectors optional branch/event/purpose; match latest relevant run, not arbitrary latest run. Purpose deployment/test/other; unknown purpose defaults other/attention on failure. Mock deployment mapping via environment and explicit run association.
- Monitoring website URL is authoritative for probe; environment URL is display/navigation only. No actual probes in local draft.
- Completed means accepted; released feature means accepted and published; no redundant completedAccepted flag. Never infer acceptance from deployment. Cancelled package excluded from denominator, marked separately.
- Pending binding event with linked preparations alerts per unresolved preparation, not duplicate event; all completed/cancelled means prepared. Event without preparation list informational unless separately defined binding obligation. Other pending binding dates alert once; linked same-cause effects dedup. Low impact modifier remains as specified.
- Demo auth is UI only. Local storage may hold mock snapshot/visual slots/preferences, never secrets. No Supabase/GitHub SDK or external data requests. Stable fixture repo IDs seed appearance.
- Do not use prior external prototype code as baseline. Preserve agreed full scope; document limitations rather than silently reducing it.

