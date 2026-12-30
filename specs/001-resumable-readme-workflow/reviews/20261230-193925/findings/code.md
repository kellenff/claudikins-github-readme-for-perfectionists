# Findings: code

## 1
- severity: Suggestion
- location: skills/deep-dive/references/what-to-extract.md:277
- claim: the facts template no longer has a place for the entry point itself (command, export or route name), only for what it does.
- evidence: The "Entry Points" section holds only `- [what it does]`. The base version of `skills/deep-dive/SKILL.md` had `- [file:line] - [what it does]`, and both old templates had `**Entry Point:** [main file/command]` under Project Overview; that line is gone too. The general rule to end each fact with its source brings back `file:line`, but not the name. `pen-wielding` reads only the saved results and must check "Entry points documented match identified entry points" (`skills/pen-wielding/SKILL.md:91`), so a result that follows the template literally can lack the command or export name it needs. Fix: `- [command, export or route]: [what it does]`. Confidence 80.

## Earlier findings
- E1: resolved - `skills/grfp/SKILL.md:27-29` makes the accepted refresh or requested re-run the choice and skips "Choosing the next phase"; step 6 then calls it with `--rerun` or `--rerun <commit>`.
- E10: resolved - `skills/grfp/references/state.md:147-148` says that revising or approving keeps `commit` and sets `updated` to today.
- E11: resolved - step 3 of `skills/pen-wielding/SKILL.md:42` runs "Checks against saved results" and corrects the draft before it is saved, and line 85 says the section is part of step 3.
- E12: resolved - `skills/grfp/references/state.md:189` writes each public item with `Public: yes` in the approving write, which `skills/crystal-ball/SKILL.md:24` follows, and the template at line 98 now allows `yes`.
