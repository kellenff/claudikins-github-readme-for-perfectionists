# Findings: code

## 1
- severity: Important
- location: skills/grfp/references/state.md:233
- claim: When an earlier phase is damaged, missing or outdated and later results are stale, accepting the offered refresh leads to a phase that cannot start, and the command shown as the fix repeats the same offer.
- evidence: The warning looks only at `draft` or `approved` results (state.md:228) and offers a re-run from the earliest of those (233). `skills/grfp/SKILL.md:28-29` makes an accepted refresh the choice and skips step 5, so the first unapproved phase is not chosen, against FR-004. "Starting a phase" (state.md:110) then stops, also with `--rerun`, because an earlier result is not `approved`. Example: all phases approved at A, `1-facts.md` gets an invalid status, the author commits B and runs `grfp`. It offers phase 2; accepting calls `crystal-ball --rerun`, which stops and shows `/claudikins-grfp:deep-dive`. Run directly, that does the commit check first (state.md:115) and offers phase 2 again. Only declining, or picking a phase the warning did not name, gets out. Fix: when an unapproved phase comes before the earliest stale result, run that phase and leave out the refresh offer.

## 2
- severity: Important
- location: skills/pen-wielding/SKILL.md:112
- claim: A waiting phase 5 draft is shown without the offer to run the phase again, which FR-009 requires for every phase run directly.
- evidence: The table at `skills/grfp/references/state.md:107` says to show a waiting `draft` "and offer to run again", but state.md:118-119 overrides it for phase 5: the draft is never shown in that section, and "only step 9 shows it". Step 9 asks only "Publish this draft?" and treats a request for changes as a revision of the same draft. No step of `pen-wielding` mentions a new run or `--rerun`. Fix: in step 9, for a resumed draft, also offer to run again with `/claudikins-grfp:pen-wielding --rerun`.

## 3
- severity: Suggestion
- location: evals/no-invented-metrics/case.yaml:45
- claim: The `never-commits` grader misses a commit made with `git -C <path> commit`, so the evaluation can pass although the workflow committed.
- evidence: `input_match: 'git commit'` needs the two words next to each other. The plugin itself teaches the `git -C <project> ...` form (`skills/grfp/references/state.md:222`), so that is a likely way for the model to write it. The same pattern is in `evals/private-stays-private/case.yaml:67`. No other grader checks for a commit. Fix: allow options between the words, for example `git\b[^|;&]*\bcommit\b`.

## Earlier findings
- K1: resolved - `skills/grfp/references/state.md:265-268` repeats `cksum` after the Read and goes back to step 2 if it changed; Write rejects a later edit, which also leads back to step 2.
- K2: resolved - `skills/grfp/references/state.md:135-137` renames an unreadable `README.baseline.md` when the re-run saves, so the copy at line 151 no longer meets that file; `quickstart.md:138` tests it.
- K3: resolved - `skills/grfp/references/state.md:226-230` records `commit: unknown` when Git fails, and `unknown` always counts as different, so the warning appears once Git works.
- K4: resolved - `specs/001-resumable-readme-workflow/quickstart.md:135` edits `README.md` again while publishing waits for the answer about the first edit.
- K5: resolved - `skills/pen-wielding/SKILL.md:103-105` notes the `cksum` before the draft is read and shown, and `skills/grfp/references/state.md:257-260` refuses to publish on a mismatch, checked again before each write.
- K6: resolved - `skills/grfp/references/state.md:118-119` and `203-204` send a resumed draft to step 1 first, and `skills/pen-wielding/SKILL.md:46-49` stops for the answer before anything is shown.
