# Findings: types

## 1
- severity: Important
- location: skills/grfp/references/state.md:65
- claim: The *Commands* status set cannot record a command that has run and failed but is not yet resolved.
- evidence: Values are `passed`, `failed-kept`, `not-run` (declined) and `not-asked`. Lines 151-152 require a command's result to be written before going on, and `failed-kept` implies the author already chose to keep it. A run that stops between the failure and that choice can only record a false value or leave `not-asked`.

## 2
- severity: Important
- location: skills/deep-dive/references/what-to-extract.md:277
- claim: An entry point record has no field that says which entry point it is.
- evidence: The template line is only `- [what it does]`. The base version had `[file:line] - [what it does]` plus `**Entry Point:** [main file/command]`, and both identifiers are gone. The source suffix gives where the fact was found, not the command or export name, yet pen-wielding checks that "Entry points documented match identified entry points".

## 3
- severity: Suggestion
- location: skills/deep-dive/references/what-to-extract.md:264
- claim: The `Type` value set does not cover every type the detection checklist can produce.
- evidence: The checklist can conclude **Container** (line 16) and Python or Rust CLI, but the template offers `[CLI/library/framework/plugin/app/API]`. It has no container value, and `framework` has no detection rule.

## 4
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:34
- claim: The `Low` confidence level is defined as a guess, while the next rule forbids guessing.
- evidence: "**Low:** guessed from structure" is followed by "If something cannot be found, list it as missing. Do not guess it." Nothing says when a fact is a Low fact and when it is missing.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:40
- claim: `commit` is only checked for presence, so a malformed value is not classed as damage.
- evidence: Values are "full commit hash, or `none`" but Validation is "must be present". `status` and `updated` reject bad values. A value such as a short hash would differ from HEAD and raise a commit warning instead.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:57
- claim: Nothing checks that `baseline` agrees with whether `README.baseline.md` exists.
- evidence: Line 59 treats a record without a draft (or the reverse) as damage, but not `baseline: file` with no `README.baseline.md`. Publishing step 2 compares against that file and has no rule for when it is missing.

## 7
- severity: Suggestion
- location: skills/grfp/references/state.md:63
- claim: The four lists in `5-record.md` have no body format, unlike the facts and roadmap files.
- evidence: Fields are named in prose only, with no headings or item template. Later sessions must re-read the lists, compare exemptions with the draft and show them at approval.
