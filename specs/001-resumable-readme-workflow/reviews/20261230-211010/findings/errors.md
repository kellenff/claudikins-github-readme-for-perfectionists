# Findings: errors

## 1
- severity: Critical
- location: skills/grfp/references/state.md:240
- claim: A failed fallback copy can be silently accepted as a successful publication.
- evidence: Step 3 checks the second comparison and the linter but never checks the exit status of `cp`. A destination close error or a failure to copy metadata can leave matching bytes and a nonzero exit status. Step 4 can then approve the record without reporting the error. The stop rule at line 140 covers writes in `.grfp/`, while this copy writes to the project root. Check the copy result before comparing again. For example, “If `cp` fails, report its error and go to step 5 even if the files match.”

## 2
- severity: Critical
- location: skills/grfp/references/state.md:236
- claim: The conditional read can skip the change check when a README disappears before publication.
- evidence: Step 2 can find a README identical to the baseline. If the author deletes it before step 3, the condition for Read is false. The change check follows that read, leaving it unclear whether the skill must repeat step 2 or can silently recreate the deleted file. Make the check independent of the read. For example, “If the file appeared or disappeared since step 2, repeat step 2 before writing.”

## 3
- severity: Important
- location: skills/grfp/references/state.md:132
- claim: An interrupted rebuild of an unreadable result can leave every old approval effective once read access returns.
- evidence: With all phases approved, deny read access to `1-facts.md` and deny writes to `2-roadmap.md`. The save skips the unreadable facts, then line 140 stops on the first failed downstream write. Restoring access exposes the old approved facts and all four old approvals. Lines 86–92 now report completion despite line 135 promising that the interrupted phase runs again. No replacement draft was saved, so the immediate failure is loss of the pending rebuild. Persist the pending phase before attempting downstream writes. For example, “If the current result cannot be marked outdated, record the pending phase separately and resume it until its new draft is saved.”

## 4
- severity: Important
- location: skills/grfp/references/state.md:86
- claim: A present but unreadable README draft can pass the phase 5 state check.
- evidence: The router reads the numbered files and checks only whether the draft and record both exist. An approved record paired with a permission-denied or unreadable `README.draft.md` can therefore produce “the README is done.” A waiting record can enter the resume path in `skills/pen-wielding/SKILL.md:20` without a prescribed response to the failed draft read. Apply the damage rule to the pair. For example, “Read both files. If either read fails, name the file and error and treat phase 5 as damaged.”

## 5
- severity: Important
- location: skills/pen-wielding/SKILL.md:27
- claim: A failed checker prerequisite probe has no explicit outcome when the prerequisite exists.
- evidence: Step 1 asks only if a prerequisite is missing. An installed Node executable can fail with permission denied, an unsupported version or an invalid version response. A script read can also fail with an I/O error. The general rule in `skills/grfp/references/state.md:186` requires consent, but step 1 gives no instruction to surface these failures before drafting or showing a resumed draft. For example, “If either check fails, report the failed check and its error or detected version, then ask whether to continue unchecked.”

## 6
- severity: Important
- location: skills/grfp/references/state.md:210
- claim: The commit warning has no recovery path when the saved refresh decisions cannot be read.
- evidence: The warning depends on whether `declined-commits` lists the current hash. A permission error, truncated read or I/O failure leaves that answer unknown. The damage rule covers numbered results and the stop rule at line 140 covers mutations. Treating the failed lookup as an empty list can repeat a declined warning, while assuming a match can suppress a needed warning. For example, “If the file exists but cannot be read completely, name it and the error and stop until access is restored.”

## 7
- severity: Suggestion
- location: skills/grfp/SKILL.md:24
- claim: A failed state guide read gives the author only the filename.
- evidence: The router and the three phase skills stop on a refused guide read (`skills/deep-dive/SKILL.md:14`, `skills/crystal-ball/SKILL.md:14`, `skills/pen-wielding/SKILL.md:14`). They omit the cause and recovery step, and only name refusal explicitly. A missing guide, permission denial and an I/O error need different remedies. For example, “If a guide cannot be read, show its path and the read error, ask the author to restore access, and stop until they retry.”

## Earlier findings
- H1: resolved - Lines 167–170 replace any unfinished temporary copy and rename it only after a successful copy.
- H2: resolved - Lines 233–235 send a missing or unreadable required baseline to step 5 before any README write.
- H3: resolved - Lines 233–235 explicitly route a failed pre-write comparison to step 5, which reports the error and preserves the draft status.
- H4: resolved - Lines 243–246 put cleanup before approval and route cleanup failure to the unfinished publication report.
- H7: partly - The failed write stops the save, but an unreadable current result leaves no durable indication of the interrupted rebuild if the first downstream write fails and read access returns. See finding 3.
