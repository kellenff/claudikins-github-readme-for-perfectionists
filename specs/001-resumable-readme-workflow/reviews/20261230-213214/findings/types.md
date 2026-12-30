# Findings: types

## 1
- severity: Important
- location: skills/grfp/references/state.md:83
- claim: No transition covers an author asking to change an already approved result, so later results can stay approved on stale content.
- evidence: The transition table (lines 72-81) has no "approved + author asks for changes" row. Line 83 exempts only a "waiting draft". Line 157 mentions "Revising or approving a result" without saying what status an approved result takes, or that later ones become outdated. Only a saved new draft or a re-run marks later results outdated.

## 2
- severity: Suggestion
- location: skills/grfp/references/state.md:152
- claim: A new phase 5 run can inherit a `passed` command result from the previous record, although the code may have changed.
- evidence: The save step marks only commands "without a recorded result" as `not-asked`, and does not limit "recorded" to the current run. Command entries (lines 67-68) carry no commit.

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:42
- claim: The `commit` validation is weaker than its declared values, so a malformed hash is not treated as damage.
- evidence: Values are "full commit hash, or `none`" but Validation is only "must be present", while `status` and `updated` reject invalid values. A truncated hash would instead compare unequal and raise a commit warning.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:64
- claim: A `5-record.md` missing one of its four lists is not defined as damaged, so it reads the same as an empty list.
- evidence: Damage (lines 61-62) covers unreadable files, missing or invalid frontmatter fields and record/draft pairing. The lists have no required headings and no explicit "none" entry, and approval reports omitted claims and unrun commands from them.

## 5
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:35
- claim: The confidence levels have no clear value for a fact read directly from source code.
- evidence: High is "stated in a config file, shown by a command, or given by the author", Medium is "inferred from patterns in the code", Low is "guessed from structure". An export or route seen at `file:line` is none of these.
