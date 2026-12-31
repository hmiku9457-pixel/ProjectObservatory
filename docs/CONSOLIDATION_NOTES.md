# Consolidation notes
Generated structural TypeScript types cover current schema properties, but do not encode conditional requirements, unknown extension fields or semantic rules. Validation pipeline requires a real injected Draft 2020-12 validator with format assertions; no dependency has been installed. Date validation now accepts offset timestamp-shaped values; strict validity and same-day ordering remain open. Binding non-event dates now remain visible with linked preparations; review potential duplicate causes. Presentation model is a candidate composition of existing rules, not a new source of truth. No full lifecycle/health/activity derivation yet. Four new tests authored, not executed. No production integration or deployment.

See INSTANT_CONSOLIDATION.md for current baseline.
