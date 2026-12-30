# Critique: specs/001-resumable-readme-workflow/tasks.md

- kind: tasks
- rung: paseo
- families: deepseek
- labels: none. DeepSeek was chosen by the user. Its first attempt failed on an output limit without findings; this is a fresh retry
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation

## Critical
None

## Important
None

## Suggestion

1. **T059 / T063** — Claim: T059 never tells the implementer to run section 6's `cmp` and approved-record check, yet T063 says to rerun a "`cmp` ... check from T059".
   Reasoning: `quickstart.md` section 6 keeps the check "`cmp README.md .grfp/README.draft.md` matches and `.grfp/5-record.md` is `approved`, so the plugin produced it" under "Then confirm:", separately from the README content bullets, while T059 asks only for "the content checks in section 6 against `README.md`, `LICENSE` and `CHANGELOG.md`" and its own `grep`; add the `cmp`/`5-record.md` check to T059 explicitly.

## Previous findings

| Old # | Verdict | Evidence |
| --- | --- | --- |
| 1 | resolved | T009 now says deep-dive's detection tables "largely duplicate" `what-to-extract.md` and says to "merge any entry that file lacks into it, then delete those detection tables here", matching `plan.md`'s "Move deep-dive's duplicated detection tables into `what-to-extract.md` only"; the overlap with `what-to-extract.md` lines 9-20 and 52 is acknowledged and covered by the merge. |
| 2 | resolved | T061 now adds "four edge cases from `spec.md` once each: no Git repository, a `README.md` that cannot be written, `--resume` with nothing saved, and no readable comparable READMEs (`--disallowedTools WebFetch`)", covering the four cases in `spec.md` lines 146, 150, 151 and 156. |
