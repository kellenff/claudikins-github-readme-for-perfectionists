# Findings: code

Reviewed both plugin manifests, LICENSE, the four listed skills, the extraction checklist and the shared workflow state against `1787804014348f04fb24ce4908a3dfd61d0d7fd6`.

## 1
- severity: Important
- location: skills/grfp/references/state.md:59
- claim: A waiting draft can reach publishing with its required baseline missing.
- evidence: Confidence 89/100. Delete only `README.baseline.md` after saving a draft with `baseline: file`. Lines 59–60 and 85–86 accept the intact record and draft. A resume skips baseline capture, yet line 231 requires a comparison with the original README under FR-011. The instructions give no outcome for a missing or unreadable comparison file. Check the recorded baseline before publishing and stop with the file error if the comparison cannot be made.

## 2
- severity: Important
- location: skills/grfp/references/state.md:132
- claim: A commit made during a phase can hide stale research from the next refresh check.
- evidence: Confidence 87/100. Phase 1 can read a dependency file at commit A, then save after commit B changes that file. Step 2 records the current commit B, so line 207 sees no difference even though the fact came from A. Capture the commit before collecting evidence and retain it through the save, or repeat the affected research if the commit changes.

## Earlier findings
- G1: resolved - Lines 136–137 require a fresh Read before replacing existing files, including the private roadmap. Lines 233–234 explicitly require it for README.md.
- G2: resolved - Lines 236–239 limit the copy to exit 1 and send comparison errors to the failure path.
- G3: resolved - Lines 202–206 require a warning on Git failure whenever a saved result records a commit, including in a project subfolder.
- G4: resolved - Lines 59 and 109–110 classify unreadable results as damaged and require naming the file and error.
- G7: resolved - Lines 234–235 forbid another write after a refusal or failure. The copy requires a successful Write and a confirmed mismatch.
