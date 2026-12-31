# Thorough Review

- tier: COMPLEX (13127 tokens, 8 modules)
- rung: paseo
- families: claude (Opus Latest, Sonnet Latest), openai (Sol Latest)
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation and commit trailers
- labels: same-family pair (01)
- failed: DeepSeek could not start as a verifier because the local OpenCode server was down; Qwen runs on the same server and was not tried. Separate Opus agents verified 01 and 02 instead
- skipped: Gemini (about 1% of its weekly quota left)
- scope: 9 plugin files against `1787804`; 89 tooling files under `.specify/` left out

Reviewers: Opus for code, errors and tests; Sol for the second code pass and alignment; Sonnet for types, comments, simplify and tasks. No finding was verified by a model that raised it. Opus is from the author's family.

## Confirmed

- **03** `code:skills/grfp/references/state.md:241` (Important): an edit to `README.md` between the change check and the Read is overwritten without asking. Raised by Opus (code, errors). Verifier: Sol.
- **04** `errors:skills/grfp/references/state.md:252` (Important): when the baseline copy cannot be read, the advised `--rerun` fails on that same file, after the waiting draft has already been marked `outdated`. Raised by Opus. Verifier: Sol, who reproduced the refused copy.
- **05** `errors:skills/grfp/references/state.md:207` (Important): a result saved while Git fails records `commit: none`, so no later commit warning ever appears, even after Git works again. Raised by Opus. Verifier: Sol.
- **06** `tests:specs/001-resumable-readme-workflow/quickstart.md:84` (Important): no case edits `README.md` a second time while publishing waits for the answer about the first edit. Raised by Opus. Verifier: Sol.

## Disputed

- **01** `code-2:skills/grfp/references/state.md:242` (**Critical**): if `README.draft.md` is edited while the author reads it, the edited text can be published and approved unseen. Raised by Sol. Both Opus verifiers agreed that the gap is real but refuted Critical: the edit would normally be the author's own, approval is still required, and the original stays in the baseline. The second rated it Important. Listed because a refuted Critical is never dropped.
- **02** `code-2:skills/grfp/references/state.md:117` (Important): a resumed draft can reach the approval question before the author agrees to go on unchecked. Raised by Sol. Refuted by Opus: `state.md:186-190` requires asking before anything is shown, also for a resumed draft, and step 1 of `pen-wielding` still runs. Listed because only the author's family refuted it.

## Refuted

None.

## Unverified

None.

## Earlier findings

Seven findings from review `20261230-211010` were checked again. Each was judged **resolved** by both Opus and Sol.

- A late edit erased by the `cp` fallback (was Critical)
- `README.md` deleted before the write (was Critical)
- Old approvals returning after a failed rebuild
- An unreadable draft reported as done
- An unreadable `declined-commits`
- No test that blocks only `private-roadmap.md` (was Critical)
- No test that makes every item public

## Advisory (not verified, never gates)

Important:

- types `skills/grfp/references/state.md:83`: no transition for changing a result that is already approved, so later results can stay approved on old content.
- comments `skills/pen-wielding/SKILL.md:119`: the heading says "Old writing rules (removed in work item 6)", but the rules still apply.

Suggestions:

- errors `state.md:231`: `--status` is not told to show the error detail.
- errors `state.md:143`: the failed-write rule gives no recovery step.
- errors `grfp/SKILL.md:24`: the stop rule covers only refused reads.
- errors `grfp/SKILL.md:31`: no rule for a refused phase skill call.
- errors `deep-dive/SKILL.md:38`: an unreadable source can be recorded as "none found".
- tests `quickstart.md:127`: the cases do not say how to lock a file.
- tests `quickstart.md:101`: `--restart` has only a success case.
- types `state.md:152`: a new run can inherit `passed` command results.
- types `state.md:42`: a malformed `commit` value is not treated as damage.
- types `state.md:64`: a missing list in `5-record.md` is not treated as damage.
- types `deep-dive/SKILL.md:35`: no confidence level for a fact read from source code.
- comments `pen-wielding/SKILL.md:51`: "Added in work item 4" does not say to skip the step.
- comments `deep-dive/SKILL.md:40`: the heading keeps a stale number, "6.".
- simplify `deep-dive/SKILL.md:40`: chat history rules are duplicated in `what-to-extract.md`.
- simplify `deep-dive/SKILL.md:21`: the steps repeat the checklist.
- simplify `state.md:119`: move the after-approval rules to their own section.
- simplify `state.md:146`: relabel the phase 5 substeps.
- simplify `state.md:219`: some rules are stated twice.
- simplify `state.md:14`: rename the "Entity" column to "Contents".
- simplify `crystal-ball/SKILL.md:106`: the bullets repeat the template.

## Tasks

T001-T013 are marked done: 10 found, 0 partial, 0 missing, 3 unverifiable in part (T005, T012, T013: their install and live runs are recorded only in commit messages).

Gate: clear (1 disputed Critical)
