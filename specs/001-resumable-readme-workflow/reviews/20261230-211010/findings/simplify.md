# Findings: simplify

## 1
- severity: Suggestion
- location: skills/grfp/references/state.md:78
- claim: Consolidate the two re-run transitions into the existing `outdated` then `draft` sequence.
- evidence: The table gives both `draft`, `approved` → `draft` when a phase runs again and `draft`, `approved` → `outdated` → `draft` when its re-run starts saving; the saving procedure at lines 130–134 already specifies the latter sequence. One complete transition avoids maintaining two descriptions of the same operation.
