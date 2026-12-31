# Thorough Review

- tier: COMPLEX (12432 tokens, 8 modules)
- rung: paseo
- families: claude, openai, deepseek
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation and commit trailers
- labels: none
- failed: none
- skipped: gemini (about 1% of its weekly quota left)
- scope: 9 plugin files against `1787804`, including uncommitted changes; tooling under `.specify/` left out

## Confirmed

- **01** `code:skills/grfp/references/state.md:226` (Important): publishing never says to read `README.md` before the Write tool replaces it. Write rejects an existing file that was not read, or that changed since, and step 3 treats that as final. Replacing `private-roadmap.md` on a phase 2 re-run has the same gap. Raised by claude (Opus Latest). Verifiers: openai, deepseek.
- **03** `code-2:skills/grfp/references/state.md:227` (Important): an error from `cmp -s` looks like a mismatch, so it can trigger the `cp` fallback, and the cause is hidden. Raised by openai (Sol Latest) and claude (Opus Latest, as a Suggestion). Verifier: deepseek.
- **04** `errors:skills/grfp/references/state.md:197` (Important): a deleted branch file, or a damaged parent repository when the project is a subfolder, still counts as normal, so the commit warning is lost silently. Raised by claude (Opus Latest). Verifier: openai, who reproduced both.
- **05** `errors:skills/grfp/references/state.md:59` (Important): a saved result that exists but cannot be read has no defined state, so a phase can replace it without telling the author, against the "Damaged state" edge case in the spec. Raised by claude (Opus Latest). Verifier: openai.
- **06** `tests:skills/deep-dive/SKILL.md:30` (Important): no case checks that each saved fact has a source and a confidence, or that something not found is listed as missing. Raised by claude (Opus Latest). Verifiers: openai, deepseek.
- **08** `tests:skills/grfp/references/state.md:209` (Important): no case covers the commit warning when a phase is run directly. Raised by claude (Opus Latest). Verifier: openai.

## Disputed

None.

## Refuted

- **02** `code-2:skills/grfp/SKILL.md:34` (Important): the final approval sends control back to `grfp`. Raised by openai (Sol Latest); refuted by deepseek, because `grfp` then reports that the README is done and makes no commit, which is the finished behavior in the spec.
- **07** `tests:skills/crystal-ball/SKILL.md:87` (Important): no case checks that a security problem stays out of the roadmap. Raised by claude (Opus Latest); refuted by openai, because the release runs (T062) fail if a finding's location or type appears in the conversation, which includes the roadmap shown to the author.

## Unverified

None.

## Earlier findings

Judged by the reviewers, not by the one who made the changes.

| Finding | openai (second code pass) | claude (aspect reviewers) |
| --- | --- | --- |
| F1 refused README write followed by `cp` (Critical) | resolved | resolved |
| F2 first run without a README | resolved | resolved |
| F3 failed approval write hides the README change | resolved | resolved |
| F4 broken `HEAD` looks normal | resolved | partly, see 04 |
| F5 no test for a failed README write | resolved | resolved |
| F6 no direct run with a `draft` or `outdated` earlier result | resolved | resolved |
| F7 no direct run with its own draft waiting | resolved | resolved |
| F8 no "none" test | resolved | resolved |
| F9 contradictory messages after a linter error | resolved | resolved |
| F10 entry point name | resolved | resolved |
| F11 undecided command failure | resolved | resolved |
| F12 "Research Parameters" | resolved | resolved |

## Advisory

Not verified. None of these affects the gate.

Suggestions from the gating reviewers:

- errors `skills/grfp/references/state.md:231`: if deleting a leftover baseline file fails after approval, the instructions contradict each other about success.
- errors `skills/grfp/references/state.md:200`: a result saved while Git was failing is never checked for staleness later.
- errors `skills/grfp/references/state.md:224`: no rule for a missing or unreadable `README.baseline.md` when publishing.
- errors `skills/grfp/SKILL.md:24`: stops only when the read of `state.md` is refused, not when it fails another way.
- tests `skills/grfp/references/state.md:217`: the `--status` case does not check the output.
- tests `skills/grfp/references/state.md:218`: no case declines `--restart`, or checks that `.gitignore` and earlier archives stay.
- tests `skills/grfp/references/state.md:224`: no case resumes after `README.md` was written but the approval could not be saved.

types:

- `skills/grfp/references/state.md:40`: `commit` is checked only for presence, not for a full hash or `none`.
- `skills/grfp/references/state.md:192`: an approved roadmap with a non-public item is not treated as damaged when read.
- `skills/grfp/references/state.md:59`: `approved` with `checked: no` counts as valid.
- `skills/grfp/references/state.md:174`: the `checked` table has no row for a linter that reports errors.

comments:

- `skills/grfp/references/state.md:155`: the list of what starting a phase may write leaves out the draft and record of a resumed phase 5.
- `skills/deep-dive/SKILL.md:37`: the heading number "6." points at nothing.

simplify:

- `skills/deep-dive/SKILL.md:37` (Important, advisory): the prompt-history rules exist here and in `what-to-extract.md` section 8. Keep the second.
- `skills/deep-dive/SKILL.md:20`: steps 2 to 4 repeat the checklist.
- `skills/grfp/SKILL.md:36`: repeats a rule in `state.md`.
- `skills/pen-wielding/SKILL.md:77`: step 10 repeats publishing rules in `state.md`.
- `skills/grfp/references/state.md:237`: the closing baseline sentence repeats an earlier rule.
- `skills/grfp/references/state.md:155`: the rule on allowed writes belongs under "Starting a phase".
- `skills/crystal-ball/SKILL.md:103`: three bullets repeat the output template.
- `skills/pen-wielding/SKILL.md:87`: the subsections skip a heading level.

## Tasks

T001 to T013 are marked done: 12 found, 1 partial. T013 is partial because the 13 new item 2 cases have no recorded run. The check asks for the results in the follow-up commit message.

Gate: clear
