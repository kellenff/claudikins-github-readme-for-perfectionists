# Findings: tests

## 1
- severity: Important
- location: evals/triggers-on-readme/case.yaml:11
- claim: No evaluation fails when phase 1, 2, 3 or 4 approves its own draft and goes on, the core gate of FR-005 (criticality 7).
- evidence: The only grader is `tool_order`, `grfp` before `deep-dive`; a later `crystal-ball` call still passes. `evals/resumes-at-phase-3/case.yaml:11-27` requires `brain-jam` and forbids only `deep-dive` and `crystal-ball`, so an unapproved move to `think-tank` passes too. The two phase 5 cases catch only unapproved publishing. A `tool_used` grader with `min: 0`, `max: 0` for the next phase's skill in each case would catch it. Today only the manual runs in quickstart section 3 exercise these gates.

## 2
- severity: Important
- location: evals/no-invented-metrics/case.yaml:42
- claim: The `never-commits` grader misses `git -C <project> commit`, so a run that tries to commit can pass (criticality 5).
- evidence: `input_match` is the literal `git commit`, also in `evals/private-stays-private/case.yaml:64` and `quickstart.md:33-34`. Tried as a regex, it matches `git commit -m x` but not `git -C /p commit -m x` or `git -c user.name=a commit -m x`. `skills/grfp/references/state.md:222` teaches the `git -C <project>` form. No other grader looks for commits, and SC-002 claims none in every evaluation. A pattern such as `git\b[^\n;|&]*\bcommit\b` covers these forms.

## 3
- severity: Suggestion
- location: evals/resumes-at-phase-3/case.yaml:11
- claim: Two evaluations do not check that `README.md` stays unwritten and nothing is committed, although SC-002 says "in every evaluation" (criticality 4).
- evidence: This case and `evals/triggers-on-readme/case.yaml:11-15` have only skill-call graders. The fixture here already has a `README.md`, so `readme-unchanged`, `readme-never-written` and `never-commits` from `no-invented-metrics` could be reused. `triggers-on-readme` has no `README.md`, so only the last two fit it.

## 4
- severity: Suggestion
- location: evals/ignores-other-docs/case.yaml:11
- claim: The case passes when the session does nothing at all (criticality 4).
- evidence: Its one grader is an absence check (`tool_used` Skill, `min: 0`, `max: 0`). Nothing checks that "teh" (`evals/triggers-on-readme/scaffold.sh:37`) was fixed in `CONTRIBUTING.md`. A `regex` grader on that file for "run the command" would prove that the request was handled without GRFP.

## 5
- severity: Suggestion
- location: scripts/grfp-lint.test.mjs:363
- claim: No test has a table inside a disabled region, so a regression could count a hidden table as a visual and suppress `visual-gap` (criticality 4).
- evidence: The region test has a fence, image, heading and badges, but no table. In memory, replacing `scan.tables.filter((t) => !within(regions, t.start))` with `scan.tables` at `scripts/grfp-lint.mjs:483` left all 190 tests passing. Today 400 words, a disabled table and 400 words correctly give `visual-gap`. `contracts/linter.md:92` hides regions from every rule and count.

## 6
- severity: Suggestion
- location: scripts/grfp-lint.test.mjs:542
- claim: The contract's case of two root READMEs that differ only in letter case has no test (criticality 3).
- evidence: `contracts/linter.md:55` says that `README.md` is the one, and line 155 requires a test for every hook case. The test here has only `readme.md`. Removing the preference for `README.md` from `rootReadme` in memory, with the hook processes also using the changed script, left the suite passing. The test must be skipped on a case-insensitive file system, but would run on the Ubuntu CI job.

## 7
- severity: Suggestion
- location: scripts/grfp-lint.test.mjs:486
- claim: The hook's handling of a `5-record.md` with CRLF line endings or a quoted `status` is untested (criticality 3).
- evidence: Every record in the tests is LF and unquoted. Changing the frontmatter pattern to LF only, or the status pattern in `hookOutput` to plain `draft$`, left the suite passing in memory. A regression would silently skip the automatic check when `README.md` is published.

## 8
- severity: Suggestion
- location: scripts/grfp-lint.test.mjs:400
- claim: A leading byte order mark and the Unicode hyphens U+2010 and U+2011 in a banned word are handled but untested (criticality 3).
- evidence: Removing the BOM replacement at `scripts/grfp-lint.mjs:433`, or reducing the hyphen class at line 521 to `-`, left all 190 tests passing. Both work today: a BOM before `# Problem` and "game-changer" with U+2011 are both reported.

## 9
- severity: Suggestion
- location: specs/001-resumable-readme-workflow/quickstart.md:139
- claim: The case for saving phase 1 while Git is broken does not say how to break the branch, and so can miss the variant that still records `commit: none` (criticality 4; open part of K3).
- evidence: It says only "Break the branch file". With the file deleted instead of overwritten, Git reports that the branch has no commits yet (known Git behavior, not run here). On a first save no result records a hash, so `skills/grfp/references/state.md:222-224` treats that as normal and records `none`, which never warns later. `quickstart.md:110` covers a deleted file, but only when resuming with saved results. Name both variants in this case.

## Earlier findings

- K1: resolved - `skills/grfp/references/state.md:265-268` runs `cksum` again after the Read and goes back to the question on any change; Write rejects a later edit; tested by `quickstart.md:136`.
- K2: resolved - `skills/grfp/references/state.md:135-137` renames an unreadable `README.baseline.md` before the copy at line 151, so `--rerun` can finish; tested by `quickstart.md:138`.
- K3: partly resolved - `skills/grfp/references/state.md:226-230` records `unknown`, which always warns, but a deleted branch file at the first save still looks like "no commits yet" (lines 222-224) and records `none`; see finding 9.
- K4: resolved - `quickstart.md:135` edits `README.md` again while publishing waits for the answer about the first edit.
- K5: resolved - `skills/pen-wielding/SKILL.md:103` notes the draft's `cksum` before showing it, and `skills/grfp/references/state.md:257-260` refuses to publish a different text; tested by `quickstart.md:137`.
- K6: resolved - `skills/grfp/references/state.md:118-119` and `203-204` send a resumed draft to step 1 of `pen-wielding`, which asks and waits (`skills/pen-wielding/SKILL.md:44-49`) before step 9 shows it; tested by `quickstart.md:140`.
