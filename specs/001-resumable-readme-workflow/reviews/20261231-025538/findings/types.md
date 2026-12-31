# Findings: types

## 1
- severity: Important
- location: skills/pen-wielding/SKILL.md:89
- claim: A command left as `failed` (undecided) by an interrupted run is never revisited and can be published without being reported.
- evidence: Step 7 saves `failed` (line 92) before asking to rerun (line 93), but selects only `not-asked` entries. A resumed draft skips steps 3 and 4, step 8 adds only new commands, and step 9 (line 109) lists only not-run and kept failures. `state.md:68` says none is `failed` at approval, but no step enforces it. Fix: step 7 also takes `failed` entries.

## 2
- severity: Suggestion
- location: skills/grfp/references/state.md:154
- claim: It is unclear whether command results from the previous run's record carry into a new run, so a stale `passed` can suppress re-verification after a refresh.
- evidence: Save step 3 overwrites `5-record.md` and marks `not-asked` only commands "without a recorded result", without saying "recorded in this run". Step 7 asks only about `not-asked`, and step 9 does not list `passed`.

## 3
- severity: Suggestion
- location: skills/think-tank/SKILL.md:22
- claim: The blueprint has no defined slot for public roadmap items, although phase 5 expects both a roadmap section and the blueprint's section order.
- evidence: Think-tank reads only `1-facts.md` and `3-angle.md`; its section table and the orderings in `structural-templates.md` have no Roadmap entry. Pen-wielding requires roadmap content from `2-roadmap.md` and "Section order follows the researched blueprint".

## 4
- severity: Suggestion
- location: scripts/grfp-lint.mjs:346
- claim: `grfp-allow` keys and banned-word matching normalise hyphens differently, so an exemption written with U+2010 or U+2011 silently does nothing.
- evidence: The matcher (line 521) treats `[-‐‑]` as a hyphen, while `formKey` folds only whitespace and ASCII `-`. Running `lint` on `<!-- grfp-allow: game‑changer -->` plus `A game‑changer.` (U+2011) still reports `banned-word`.

## Earlier findings
- K7: resolved - `state.md:80` and `state.md:164` make any change to an approved result a `--rerun`, and `state.md:135` marks its own and all later results `outdated` before the new content is written.
