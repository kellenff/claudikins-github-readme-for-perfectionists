# Findings: code-2

Reviewed the two plugin manifests, LICENSE, the four specified skills, and the facts and state references against `1787804014348f04fb24ce4908a3dfd61d0d7fd6`. Checked work items 0–2 against the constitution, workflow requirements and manual cases.

## 1
- severity: Critical
- location: skills/grfp/references/state.md:59
- claim: A waiting draft can pass validation with no readable copy of the README it must be compared against.
- evidence: Confidence 94. Save a draft with `baseline: file`, edit the root README, then delete `.grfp/README.baseline.md`. Lines 59–60 and 85–86 check the draft and record pair but leave this state eligible for approval. The temporary copy was deleted at line 149. Publishing step 2 requires a comparison to the missing file, and the comparison error handling in step 3 applies after the write. FR-011 requires detecting edits before replacement. Validate the saved baseline when the record says `file` and stop before writing if the comparison cannot be completed.

## Earlier findings
- G1: resolved - Lines 136–137 require a fresh Read before replacing an existing file, including the private roadmap. Line 233 explicitly requires it for the README.
- G2: resolved - Lines 235–239 reserve the copy fallback for exit 1 and route comparison errors to step 5.
- G3: resolved - Lines 202–206 require a warning on Git failure when a saved result records a commit, including when the project is a subfolder. Quickstart section 4 covers both failures.
- G4: resolved - Lines 59–60 classify unreadable results as damaged. Lines 107–110 require the file and read error and distinguish an earlier result from the phase’s own.
- G5: resolved - Quickstart line 122 checks every fact for a source and confidence and checks that the absent runtime version is listed as missing.
- G6: resolved - Quickstart line 123 runs phase 2 directly after a commit and checks the warning, recorded decline and continuation.
- G7: resolved - Lines 234–235 send refused or failed reads and writes directly to step 5 and forbid another write method.
