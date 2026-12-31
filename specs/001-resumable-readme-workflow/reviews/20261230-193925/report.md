# Thorough Review

- tier: COMPLEX (12077 tokens, 8 modules)
- rung: paseo
- families: claude, openai, deepseek, qwen
- author: claude-opus-5-6 (claude, COMPLEX), from this conversation and commit trailers
- labels: none
- failed: none
- skipped: gemini (1% of its weekly quota left)
- scope: 9 plugin files against `1787804`, including uncommitted changes; tooling under `.specify/` left out

## Confirmed

- **01** `code:skills/grfp/references/state.md:225` (**Critical**): a refused or failed write of `README.md` leads to the `cp` fallback, which replaces the file anyway. Raised by openai (Sol Latest) and claude (Opus Latest, as Important). Verifiers: deepseek, qwen.
- **02** `code:skills/grfp/references/state.md:138` (Important): a first run without a README deletes a baseline that does not exist, and the failed-delete rule then stops the run. Raised by openai (Sol Latest). Verifier: deepseek.
- **04** `errors:skills/grfp/references/state.md:196` (Important): `rev-parse -q` prints nothing for a broken `HEAD`, so it looks like a repository with no commits and the commit warning is lost. Raised by claude (Opus Latest). Verifier: openai.
- **06** `tests:specs/001-resumable-readme-workflow/quickstart.md:62` (Important): no case runs a phase directly with an earlier result that is `draft` or `outdated`. Raised by claude (Opus Latest). Verifier: openai.
- **07** `tests:specs/001-resumable-readme-workflow/quickstart.md:64` (Important): no case runs a phase directly with its own draft waiting, or checks that a direct run stops after approval. Raised by claude (Opus Latest). Verifier: openai.
- **08** `tests:specs/001-resumable-readme-workflow/quickstart.md:106` (Important): no case answers "none" to the question about public items. Raised by claude (Opus Latest). Verifier: openai.

## Disputed

None.

## Refuted

- **03** `code:skills/grfp/references/state.md:229` (Important): a failed approval write can leave the author unaware that `README.md` changed. Raised by openai (Sol Latest) and claude (Opus Latest, as a Suggestion); refuted by deepseek, see `verdicts/03-1.md`.
- **05** `tests:specs/001-resumable-readme-workflow/quickstart.md:108` (Important): no case makes the write of `README.md` fail. Raised by claude (Opus Latest); refuted by openai and deepseek, because T061 tries it.

## Unverified

None.

## Earlier findings

Judged by the reviewers, not by the one who made the changes.

| Finding | openai (second code pass) | claude (aspect reviewer) |
| --- | --- | --- |
| E1 accepted refresh | resolved | resolved |
| E2 success message | resolved | partly: contradictory after a linter error |
| E3 failed publish | partly: see 03 | resolved |
| E4 failed saves | resolved | resolved |
| E5 Git errors | resolved | partly: see 04 |
| E6 to E9 test cases | resolved | resolved |
| E10 original commit | resolved | resolved |
| E11 saved-results check | resolved | resolved |
| E12 `Public: yes` | resolved | resolved |

## Advisory

Rated Important by an advisory reviewer, not verified:

- `types:skills/deep-dive/references/what-to-extract.md:277`: entry points have no field for their name. Also raised by `code` (Suggestion) and `tasks` (note).
- `types:skills/grfp/references/state.md:65`: the command statuses cannot record a failure that the author has not decided about.
- `simplify:skills/deep-dive/references/what-to-extract.md:204`: "Research Parameters" and the section mapping have no place in the phase 1 result. Also raised by `comments` (Suggestion).

Suggestions:

- `errors:skills/grfp/references/state.md:197`: a result saved while Git fails never gets a warning later.
- `errors:skills/pen-wielding/SKILL.md:80`: contradictory messages when the linter fails after a matching write.
- `errors:skills/grfp/references/state.md:160`: a partly copied baseline is trusted by the next run.
- `errors:skills/grfp/references/state.md:217`: a `--restart` that fails partway has no recovery message.
- `errors:skills/crystal-ball/SKILL.md:82`: the GitHub issues check is skipped silently.
- `tests:specs/001-resumable-readme-workflow/quickstart.md:108`: "read-only" does not say how, so the case may not fail as meant.
- `tests:specs/001-resumable-readme-workflow/quickstart.md:101`: argument cases are incomplete.
- `tests:specs/001-resumable-readme-workflow/quickstart.md:109`: the Git failure case does not say how to cause it.
- `tests:specs/001-resumable-readme-workflow/quickstart.md:48`: no check that each fact has a source and confidence.
- `types:skills/deep-dive/references/what-to-extract.md:264`: `Type` values do not match the checklist.
- `types:skills/deep-dive/SKILL.md:34`: `Low` means a guess, but guessing is forbidden.
- `types:skills/grfp/references/state.md:40`: a malformed `commit` is not damage.
- `types:skills/grfp/references/state.md:57`: `baseline: file` without the file is not damage.
- `types:skills/grfp/references/state.md:63`: the lists in `5-record.md` have no format.
- `comments:skills/deep-dive/SKILL.md:37`: stray number "6", and (`simplify`) a second copy of checklist section 8.
- `comments:skills/grfp/references/state.md:208`: "without `--from-grfp` and `--rerun`" is ambiguous.
- `comments:skills/grfp/references/state.md:205`: does not say that the commit goes in `declined-commits`.
- `comments:skills/crystal-ball/SKILL.md:113`: "After approval" points to a section named for starting a phase.
- `comments:skills/pen-wielding/SKILL.md:17`: step 1 does not name its section in `state.md`.
- `simplify:skills/deep-dive/SKILL.md:20`: steps 2 to 4 repeat the checklist.
- `simplify:skills/grfp/SKILL.md:36`: repeats rules that `state.md` owns.
- `simplify:skills/grfp/references/state.md:104`: some rules are stated twice.
- `simplify:skills/pen-wielding/SKILL.md:18`: two redundant sentences.

## Tasks

11 of 13 done tasks found. T013 is partial: seven new cases have no record of a run in the repository. T012 is unverifiable in part: a reinstall leaves nothing to check.

Gate: blocked by 1 confirmed Critical
