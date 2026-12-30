# Findings: code

Reviewed both plugin manifests, LICENSE, the four listed skills, and their two references against the supplied base for T001–T013.

## 1
- severity: Critical
- location: skills/grfp/references/state.md:240
- claim: The fallback copy can overwrite an intervening README edit without the confirmation FR-011 requires.
- evidence: Confidence 96. Step 3 checks for edits before Write, then treats every exit 1 from the post-write comparison as permission to use `cp`. If Write saves the exact draft and the author edits it before `cmp`, the comparison returns 1 and the copy erases the edit. The second comparison only verifies the replacement. Stop on a mismatch and ask before replacing the current contents, with a fresh check before the retry.

## 2
- severity: Important
- location: skills/grfp/references/state.md:132
- claim: A failed rebuild can restore old approvals when the unreadable result becomes readable again.
- evidence: Confidence 89. With phases 1 and 2 approved, make `1-facts.md` unreadable and `2-roadmap.md` unwritable. Phase 1 runs under lines 103–111. Step 1 skips its unreadable result, then the first later status write fails and line 140 stops the save. Restore access and lines 86–92 accept both old approvals. The same gap can pair an old approved phase 5 record with a new draft if the record is unreadable and its replacement fails after line 147. Persist a pending rebuild marker before changing any result and make phase selection honor it until invalidation and the new draft save finish.

## Earlier findings

- H1: resolved - Lines 167–170 rename the temporary copy only after success and replace any unfinished copy on retry.
- H2: resolved - Lines 233–235 block the README write when a file baseline is missing or unreadable.
- H3: resolved - Lines 233–234 send any failed pre-write comparison to step 5, which reports the error and preserves the draft status.
- H4: resolved - Lines 243–246 require cleanup before recording approval and leave the draft pending on failure.
- H7: not resolved - Line 132 still skips the unreadable result without recording the rebuild before the first later write can fail.
