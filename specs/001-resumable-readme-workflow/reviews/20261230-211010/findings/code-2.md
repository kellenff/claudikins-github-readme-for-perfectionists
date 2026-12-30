# Findings: code-2

## 1
- severity: Important
- location: skills/grfp/references/state.md:132
- claim: A temporarily unreadable result can leave stale later approvals in force after an interrupted rebuild. Confidence: 85.
- evidence: The save sequence skips marking the current result outdated if it is unreadable, then updates later results one at a time. If one of those writes fails, the run stops before writing the replacement. If the original result becomes readable again with its old approved status, phase selection can skip it and any later results that were not yet invalidated. Establish a durable invalidation marker before changing later results, including when the current result cannot be read.

## Earlier findings

- H1: resolved - The copy goes to a temporary file and is renamed only after success.
- H2: resolved - Publishing stops if a file baseline is missing or unreadable.
- H3: resolved - A failed comparison before writing goes to the publishing failure outcome.
- H4: resolved - A failed baseline deletion leaves publishing unfinished and the record unapproved, with the error reported.
- H5: resolved - The direct phase invocation case now accepts the refresh and checks the handoff.
- H6: resolved - The interrupted approval case checks both the private items and the complete remaining draft.
- H7: not resolved - A temporarily unreadable approved result is not invalidated before later writes, as described in finding 1.
