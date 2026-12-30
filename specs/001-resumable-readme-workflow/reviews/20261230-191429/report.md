# Thorough Review

- tier: COMPLEX (11786 tokens, 8 modules)
- rung: paseo
- families: claude, openai, deepseek, qwen
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation and commit trailers
- labels: none
- failed: none
- skipped: gemini (1% of its weekly quota left)
- scope: 9 plugin files against `1787804`; 88 tooling files under `.specify/` left out

## Confirmed

All raised by claude (Opus Latest).

- **02** `errors:skills/pen-wielding/SKILL.md:77` (Important): step 10 always says that `README.md` is written, even when the write failed or the author declined it. Verifiers: openai, deepseek.
- **04** `errors:skills/grfp/references/state.md:126` (Important): no rule for a failed write, copy, delete or move inside `.grfp/`, so a phase can ask for approval of a result that was not saved. Verifiers: openai, deepseek.
- **05** `errors:skills/grfp/references/state.md:192` (Important): every Git failure becomes `none`, which turns off the commit warning without telling the author. Verifier: openai.
- **06** `tests:skills/grfp/references/state.md:218` (Important): no written case checks that declining the overwrite leaves `README.md` and the status alone. Verifiers: openai, deepseek.
- **08** `tests:skills/crystal-ball/SKILL.md:26` (Important): no written case checks that an unclear answer about public items is not approval. Verifier: openai.
- **09** `tests:skills/grfp/references/state.md:187` (Important): no written case stops phase 2 between its two ordered approval writes. Verifier: openai.

## Disputed

- **01** `code:skills/grfp/SKILL.md:28` (Important): the dispatcher can skip an approved phase the author chose to refresh. Raised by openai (Sol Latest) and, as a Suggestion, claude (Opus Latest).
  - deepseek, confirmed: `state.md:86` selects only the first phase that is not approved, and line 93 says never to decide from the conversation.
  - qwen, refuted: `state.md:195-196` calls the chosen phase at once with `--rerun`, and `SKILL.md:30-31` forwards it.
- **07** `tests:skills/grfp/references/state.md:179` (Important): no written case checks that "approved, but change X" is a change request. Raised by claude (Opus Latest).
  - openai, refuted: `spec.md:44`, acceptance scenario 12, has this exact reply.
  - deepseek, confirmed: see `verdicts/07-2.md`.

## Refuted

- **03** `errors:skills/grfp/references/state.md:221` (Important): a publish that fails after `README.md` changed is reported only as a failed write. Raised by claude (Opus Latest); refuted by openai, because step 10 then says that the file was written. That reason rests on the behavior that finding 02 reports as a defect, so look at 03 again when fixing 02.

## Unverified

None.

## Advisory

Rated Important by an advisory reviewer, not verified:

- `types:skills/grfp/references/state.md:144`: nothing says whether `commit` and `updated` are kept when a result is revised or approved. A new commit hash could hide the commit warning.
- `simplify:skills/pen-wielding/SKILL.md:80`: "Checks against saved results" comes after publishing and no step calls it. Also raised by `code` and `comments` as a Suggestion.

Suggestions:

- `code:skills/crystal-ball/SKILL.md:98`: nothing changes `Public: no` to `yes` on approval.
- `errors:skills/grfp/references/state.md:59`: a result that cannot be read is not counted as damaged.
- `errors:skills/grfp/references/state.md:217`: no rule for a missing baseline when publishing.
- `errors:skills/grfp/references/state.md:174`: a linter that fails when it runs has no path to the author.
- `errors:skills/crystal-ball/SKILL.md:82`: the GitHub issues check is skipped silently.
- `tests:skills/grfp/references/state.md:107`: no case with an earlier result that is a valid `draft` or `outdated`.
- `tests:skills/grfp/references/state.md:114`: no case approves a phase that was run directly.
- `tests:skills/grfp/references/state.md:41`: damage is tested only for `status` and missing phase 5 files.
- `tests:skills/grfp/references/state.md:211`: no case for a declined `--restart`, an unknown argument, or `--status` after a declined refresh.
- `types:skills/grfp/references/state.md:40`: a malformed `commit` is not treated as damage.
- `types:skills/grfp/references/state.md:62`: the lists in `5-record.md` have no written format.
- `types:skills/deep-dive/references/what-to-extract.md:264`: the `Type` values do not match the detection checklist.
- `comments:skills/deep-dive/SKILL.md:37`: leftover heading number "6". `simplify` adds that the section repeats section 8 of `what-to-extract.md`.
- `simplify:skills/deep-dive/SKILL.md:20`: steps 2 to 4 restate the checklist.
- `simplify:skills/deep-dive/references/what-to-extract.md:204`: two templates have no place in the phase 1 result.
- `simplify:skills/crystal-ball/SKILL.md:31`: checklist headings do not map to the four categories.
- `simplify:skills/grfp/SKILL.md:30`: `grfp` and `pen-wielding` restate rules that `state.md` owns.
- `simplify:skills/grfp/references/state.md:77`: two status rows describe the same event.
- `simplify:skills/grfp/references/state.md:14`: rename the "Entity" column to "Contents".

## Tasks

11 of 13 done tasks found in the code, 0 partial, 0 missing. T005 (install) and T013 (live runs) leave nothing in the repository to check.

Gate: clear
