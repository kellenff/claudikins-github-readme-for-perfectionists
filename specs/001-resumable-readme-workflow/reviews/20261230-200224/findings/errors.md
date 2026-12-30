# Findings: errors

## 1
- severity: Important
- location: skills/grfp/references/state.md:197
- claim: Two broken-Git cases still count as "normal", so the commit warning is lost without a word (rest of F4).
- evidence: The rule treats `none` as normal whenever Git says "there are no commits yet", or "not a repository" and `<project>/.git` does not exist. (a) Tested with Git 2.54.0: after deleting the current branch's file in `.git/refs/heads/` of a repository with a commit, the given command prints "your current branch 'main' does not have any commits yet", the same text as for a new repository. (b) The spec allows a project that is a subfolder of a repository. There `<project>/.git` never exists, so a parent repository with a damaged `HEAD` ("not a git repository", tested at the repository root) passes as no repository. In both cases line 201 then suppresses the warning because the current commit is `none`, even when saved results record a real commit, which contradicts "no commits yet". Showing the error whenever the current commit is `none` but a saved result records a real one would cover both.

## 2
- severity: Important
- location: skills/grfp/references/state.md:59
- claim: A saved result that exists but cannot be read has no defined state, so the author may not be told before the phase replaces it.
- evidence: Damage is defined only as "A missing or invalid field" or a record/draft mismatch, and line 109 reports only "the file and the missing or invalid field". The spec's "Damaged state" edge case also covers "a result that cannot be read" and says the author is told. Line 128 skips an unreadable own result ("if it has a readable one") and line 129 then writes over it. Line 133 covers failed writes, copies, deletes and moves, but not reads. A permission error can therefore pass as "missing".

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:231
- claim: If the record is saved as `approved` but deleting a leftover baseline file then fails, the instructions contradict each other about whether publishing succeeded.
- evidence: Step 4 first sets `approved`, then deletes `README.baseline.new.md` or `README.baseline.absent`. It sends only a failed record save to step 5, but step 5 applies "If any step above failed" and says publishing is not finished and to keep the status, which is already `approved`. Line 133 forbids reporting success after a failed delete, while `skills/pen-wielding/SKILL.md:80` reports success because the record is `approved`. The next `grfp` run says the README is done.

## 4
- severity: Suggestion
- location: skills/grfp/references/state.md:200
- claim: A result saved while Git was failing is never checked for staleness again, and later sessions do not say so.
- evidence: Any Git failure gives commit `none` (line 196), and line 129 saves that value. Line 200 warns only for results that record "a commit other than `none`". The error is shown while Git fails, but once Git works again neither the warning nor `--status` (line 208) mentions that this result has no commit to compare.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:224
- claim: Publishing does not say what to do when the record says `baseline: file` but `README.baseline.md` is missing or unreadable.
- evidence: Step 2 relies on comparing `README.md` with the baseline to protect the author's edits, but gives no rule for a comparison that cannot be made. Line 59 checks only that the record and the draft exist together, so the missing baseline is not damage. Step 5 (line 234) would then also point the author to `README.baseline.md` as the earlier copy, although it does not exist.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:227
- claim: A `cmp` that fails is indistinguishable from files that differ, so it triggers the `cp` fallback and hides the cause.
- evidence: Step 3 confirms "with `cmp -s`" and copies "if they differ now". `cmp` exits 1 for a difference and above 1 for trouble such as an unreadable file, and `-s` suppresses the message. The step does not separate the two exit codes, so a failed comparison leads to a second overwrite of `README.md`, and step 5 has no comparison error to show.

## 7
- severity: Suggestion
- location: skills/grfp/SKILL.md:24
- claim: The entry skill stops only when reading `state.md` is refused, not when the read fails for another reason.
- evidence: "If the read is refused, name that file and stop." A missing file after an incomplete install, or an I/O error, is not a refusal. The three rewritten phase skills add "Never continue without its rules" (for example `skills/pen-wielding/SKILL.md:14`), but this skill has no such sentence, although steps 2 to 6 depend on that file.

## Earlier findings
- F1: resolved - step 3 now sends a refused or failed write to step 5 and says "never write the file another way"; `cp` is only for a write that succeeded but does not match.
- F2: resolved - the old baseline is now deleted only "if there is one", so a first run without a README has no failing delete.
- F3: resolved - a failed record save goes to step 5, which tells the author the error and whether `README.md` was changed.
- F4: partly - a broken branch file, a missing object and an empty `HEAD` at the project root now show the error, but a missing branch file and a damaged parent repository still look normal (finding 1).
- F9: resolved - step 10 reports success only if the record is `approved`; after a linter error it says publishing is not finished and whether `README.md` was changed, which agrees with step 5 of "Publishing".
