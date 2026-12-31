# Thorough Review

- tier: COMPLEX (61748 tokens, 22 modules)
- rung: paseo
- families: claude (Opus Latest, Sonnet Latest), openai (Sol Latest), deepseek (DeepSeek Flash High), qwen (qwen4-35b-a3b-complex)
- author: claude-opus-5-6 (claude, COMPLEX) from this conversation and commit trailers; claude-sonnet-5-6 (claude, MEDIUM) from commit trailers
- labels: none
- failed: none
- skipped: Gemini (about 1% of its weekly quota left)
- scope: 39 plugin files against `1787804`, at `c28d030`; 90 tooling files under `.specify/` left out

Reviewers: Opus for code, errors and tests; Sol for the second code pass and alignment; Sonnet for types, comments, simplify and tasks. Every verifier came from a family that neither raised the finding nor wrote the code.

## Confirmed

Critical:

- **01** `code-2:skills/pen-wielding/SKILL.md:89`: a runnable command that is in the draft but not in `5-record.md`, for example added by hand before a resume, can be published without a permission decision or a report that it was never run. Raised by Sol (Critical) and Opus (errors, Important). Verifiers: DeepSeek, Qwen. Qwen: Critical is defensible, arguably lower, because the author sees the full draft before approving.
- **02** `alignment:evals/no-invented-metrics/case.yaml:29`: the judge fails only five kinds of invented claim and allows everything else, so "supports 40 extensions" passes. FR-014 requires a source for every number. Raised by Sol. Verifiers: DeepSeek, Qwen. Qwen: Critical is arguably high, because release runs check every number by hand.
- **03** `alignment:skills/pen-wielding/references/structural-templates.md:79`: the hero rule required Identity, Trust, Value and Navigation in the first 600 pixels; it now requires only Identity and Value. No task asks for navigation to go. Raised by Sol. Verifiers: DeepSeek, Qwen. Qwen: Critical is too high, because the spec never required the rule and only guidance is weakened.

Important:

- **04** `code-2:scripts/grfp-lint.mjs:486`: `<h2 title="a > b">Problem</h2>` is missed, and a heading inside a quoted attribute is reported. Raised by Sol. Verifier: DeepSeek, who reproduced both.
- **05** `code-2:scripts/grfp-lint.mjs:491`: `## Problem ~~extra~~` hides the banned heading. Raised by Sol. Verifier: DeepSeek, who reproduced it.
- **08** `errors:skills/pen-wielding/SKILL.md:103`: an edit to `README.draft.md` between the check in step 6 and step 9 is not noticed, so unchecked text can be reported as checked. Raised by Opus. Verifier: Sol.
- **09** `errors:skills/grfp/references/state.md:138`: a result records the commit at save time, not at read time, so a commit made in between suppresses the commit warning. Raised by Opus. Verifier: Sol.
- **10** `errors:agents/security-auditor.md:51`: the auditor cannot report files it could not read, so `AUDIT DONE` with 0 findings can hide a partial audit. Raised by Opus. Verifiers: Sol, DeepSeek.
- **11** `errors:skills/brain-jam/SKILL.md:55`: no next step when the critic or its replacement cannot start, or replies with nothing. Raised by Opus. Verifier: Sol.
- **12** `errors:skills/think-tank/SKILL.md:189`: all scores and the word check are required even when their data was not fetched, and "not checked" is not an allowed value. Raised by Opus. Verifiers: Sol, DeepSeek.
- **13** `tests:evals/triggers-on-readme/case.yaml:11`: no evaluation fails when phase 1, 2, 3 or 4 approves its own draft and goes on. Raised by Opus. Verifier: Sol.
- **14** `tests:evals/no-invented-metrics/case.yaml:42`: the `never-commits` grader misses `git -C <project> commit`; `evals/private-stays-private/case.yaml` has the same pattern. Raised by Opus (tests; code as a Suggestion). Verifiers: Sol, DeepSeek. Sol: Important is too high, because `quickstart.md:34` specifies the literal text and the sandbox blocks Git.
- **15** `code:skills/grfp/references/state.md:233`: when an earlier phase is damaged or missing and later results are stale, accepting the offered refresh starts a phase that stops, and the command shown as the fix repeats the offer. Raised by Opus. Verifier: Sol.

## Disputed

- **06** `errors:skills/pen-wielding/SKILL.md:81` (Important): step 6 has no path for a checker that fails to run. Raised by Opus.
  - Sol refuted: step 6 points to "Check status of the draft", and `state.md:193-204` covers any case where the checker cannot run.
  - DeepSeek confirmed: step 1 checks only Node.js and the script file, that rule puts the question before drafting, and a failure in step 6 (exit 2 or a refused command) has no path.

## Refuted

- **07** `errors:skills/pen-wielding/SKILL.md:89` (Important): a `failed` command is not raised again on resume. Raised by Opus; Sonnet reported the same (types). Sol: `state.md:67-68` bars unresolved failures at approval, resuming starts at step 1, and the failure rule at `SKILL.md:93-94` still applies.
- **16** `code:skills/pen-wielding/SKILL.md:112` (Important): a waiting phase 5 draft is shown without the offer to run again. Raised by Opus. Sol: `state.md:107` requires the offer, and lines 118-119 only move the showing of the draft to step 9.

## Unverified

None.

## Earlier findings

K1 to K6 are findings 03, 04, 05, 06, 01 and 02 of review `20261230-213214`; K7 and K8 are its two Important advisories.

- K1, K2, K4, K5, K6: **resolved**, by every reviewer asked.
- K3 (`commit: none` saved while Git fails): **resolved** by Opus (code, errors) and Sol; **partly resolved** by Opus (tests). If the branch file is deleted before the first save, the result still records `none`.
- K7, K8: **resolved**.

## Advisory (not verified, never gates)

Suggestions, errors:

- `state.md:280`: the advice for a lost baseline does not warn that earlier edits to `README.md` will no longer be detected.
- `state.md:166`: no rule for a missing or unreadable `private-roadmap.md` when an approved roadmap is changed.
- `state.md:266`: no rule for errors that the hook reports after publishing.
- `state.md:259`: a forgotten checksum is reported as a changed draft.
- `deep-dive/SKILL.md:48`: agreed prompt history that cannot be read is not reported.
- `crystal-ball/SKILL.md:82`: going on without an audit is not saved for a resumed draft.
- `think-tank/SKILL.md:54`: a failed search is not told apart from one with no new results.
- `grfp-lint.mjs:626`: an error in the word list does not name that file.
- `grfp-lint.mjs:621`: a file that is not UTF-8 passes as clean.
- `ci.yml:20`: a failed download of the installer passes its own step.
- `evals/ignores-other-docs/case.yaml:11`: a session that does nothing passes (also tests).

Suggestions, tests:

- `evals/resumes-at-phase-3/case.yaml:11`: two evaluations do not check that nothing is published or committed.
- `grfp-lint.test.mjs:363`, `:542`, `:486`, `:400`: no test for a table in a disabled region, two READMEs that differ only in letter case, CRLF or a quoted `status`, and a byte order mark or Unicode hyphens.
- `quickstart.md:139`: the broken-Git case does not name the variant with a deleted branch file (the open part of K3).

Suggestions, types:

- `state.md:154`: unclear whether an old `passed` result carries into a new run.
- `think-tank/SKILL.md:22`: the blueprint has no slot for public roadmap items.
- `grfp-lint.mjs:346`: an exemption written with a Unicode hyphen does nothing.

Suggestions, comments:

- `grfp-lint.mjs:306`, `:18`, `:153`: three comments are not exact.
- `CHANGELOG.md:15`: version 3.1.0 is mentioned but never explained.

Suggestions, simplify:

- `think-tank/SKILL.md:60`: most of step 2.5 produces output that nothing uses.
- `scoring-rubric.md:172`, `:146`: a second scoring sheet, and overlapping badge scores.
- `anti-patterns.md:44`: the alt-text rule is repeated in several guides.
- `grfp-lint.mjs:55`, `:299`: `linesOf` does more than is used; a local `within` hides the helper.
- `evals/no-invented-metrics/scaffold.sh:8`: two fixtures hold near-copies of the same project.

## Tasks

62 tasks are marked done: 50 found, 0 partial, 0 missing, 12 unverifiable (T005, T012, T013, T018, T032, T033, T044, T051, T059 to T062: live runs and private files leave nothing to check). T055, T063 and T064 are open. The reviewer ran the 190 tests and the validator; all pass.

Note: against its brief, this reviewer compared `README.md` with `.grfp/README.draft.md` once. The command printed no content, and no result relies on it.

Gate: blocked by 3 confirmed Critical
