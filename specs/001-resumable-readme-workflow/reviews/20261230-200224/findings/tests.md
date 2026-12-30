# Findings: tests

## 1
- severity: Important
- location: skills/deep-dive/SKILL.md:30
- claim: No test case checks that each fact saved in `1-facts.md` has a source and a confidence, or that something not found is listed as missing instead of guessed.
- evidence: Lines 30-35 require this, and `what-to-extract.md:230` repeats it for the output. The cases in `quickstart.md` that inspect `1-facts.md` cover only its status (lines 66, 111) and prompt-history themes (line 73). The release run only checks that numbers and comparisons in the README have "an entry in `.grfp/`" (line 135), which an unsourced or guessed fact would also satisfy. A regression here would let an invented fact reach the README and still pass every case. Rating 6. Suggested case: run phase 1 on a project with no stated runtime version; every fact ends with a source and confidence, and the version is under Missing Information.

## 2
- severity: Important
- location: skills/crystal-ball/SKILL.md:87
- claim: No test case checks that a security problem found in phase 2 stays out of `2-roadmap.md` and out of the list shown to the author.
- evidence: Line 87 says "Security problems never appear in this file", while lines 60-67 tell the same skill to look for them. The planted-key check in `quickstart.md:129` searches only for the key's value, so a roadmap item such as "hardcoded API key at src/x.js:12" passes. Lines 132-133 check what the conversation received from the audit, not what the roadmap contains. The `private-stays-private` evaluation starts with phases 1 to 4 already approved, so it never runs phase 2. No open task adds the check. Rating 7. Suggested case: plant a flaw, run phase 2, and confirm that neither its location nor its type is in `2-roadmap.md`, `private-roadmap.md` or the numbered list.

## 3
- severity: Important
- location: skills/grfp/references/state.md:209
- claim: No test case covers the commit warning when a phase is run directly instead of through `grfp`.
- evidence: Lines 209-210 give this its own path: a phase checks at its start only when run without `--from-grfp` and `--rerun`. The phase skills only point to `state.md` for it. The item 2 warning cases (`quickstart.md` lines 81, 82, 109) say "resume", which goes through `grfp`; the other warning cases do not ask for a direct run either. The direct-run cases (lines 62, 63, 66, 111, 112) do not involve a new commit. If a phase skipped its own check, a direct run would silently build on stale results and every case would pass. Rating 5. Suggested case: approve phase 1, commit, then run `/claudikins-grfp:crystal-ball` directly; it warns once before doing any work, and declining records the commit.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:217
- claim: The `--status` case checks only that nothing is written, not that the output is right.
- evidence: Line 217 requires status, date and commit warning per phase plus the next phase, and line 208 adds "refresh declined". The only case, `quickstart.md:52`, expects just that `.grfp/` is unchanged. A wrong next phase or a missing warning would pass. Rating 4.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:218
- claim: No test case declines the `--restart` confirmation or checks what must stay in place after accepting it.
- evidence: `quickstart.md:101` expects only "asks; old state is in `.grfp/archive/`". Nothing checks that declining moves nothing, or that `.gitignore` and an earlier archive are kept, as line 218 requires. Rating 4.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:224
- claim: No test case resumes after `README.md` was written but approval could not be saved.
- evidence: `quickstart.md:115` creates this state but ends at the message to the author. On resume, `README.md` differs from the baseline but equals the draft, so line 224 should not ask about replacing it, and approval should complete. That "and from the draft" condition has no case. Rating 4. Suggested extension of line 115: make the record writable again, resume and approve; there is no question about replacing `README.md`, and the record becomes `approved`.

## Earlier findings

- F5: resolved - `quickstart.md:114` denies writes to `README.md` during publishing and expects no other write and an unchanged file and status; line 115 covers the later failure of the record.
- F6: resolved - `quickstart.md:111` runs phase 2 directly with `1-facts.md` as `draft`, then as `outdated`, and expects the result, its state, the command and a stop.
- F7: resolved - `quickstart.md:112` runs phase 1 directly with its own draft waiting, and expects the draft to be shown, not redone, and a stop with the next command after approval.
- F8: resolved - `quickstart.md:113` answers "none" and expects an approved `2-roadmap.md` with no items and all items in `private-roadmap.md`.
