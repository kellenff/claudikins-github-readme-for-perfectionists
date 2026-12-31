# Findings: errors

## 1
- severity: Important
- location: skills/grfp/references/state.md:225
- claim: The `cp` fallback in publishing also runs when the Write tool failed or was refused, so it hides that error and can bypass the reason for it.
- evidence: Step 3 says to write with the Write tool, confirm with `cmp -s`, and "If they differ, copy the draft with `cp`". A failed Write leaves the files different, so it takes the same branch as a Write that succeeded with altered bytes. A Write that the author denied, or that was rejected because `README.md` changed after step 2 compared it, is then followed by a `cp` that overwrites the file. If the `cp` works, the publish counts as successful and no step reports the Write error. The fallback should apply only after a Write that succeeded.

## 2
- severity: Important
- location: skills/grfp/references/state.md:196
- claim: The Git command suppresses the error for an unreadable `HEAD`, so a broken repository looks exactly like one with no commits and the commit warning is lost silently (left over from E5).
- evidence: The command is `rev-parse --verify -q HEAD`. Tested in a scratch repository: with no commits it exits 1 with no output, and with a corrupt branch ref it also exits 1 with no output. Without `-q`, the corrupt case prints "fatal: Needed a single revision". Lines 197-198 require "show the error" for any other failure, but here there is no error to show and nothing to tell the cases apart. The result is `none`, and line 200 then skips the warning.

## 3
- severity: Suggestion
- location: skills/grfp/references/state.md:197
- claim: A result saved while Git is failing permanently records `commit: none`, and the author is not told that this result will never get a commit warning.
- evidence: "For any other failure ... also use `none`", and line 129 saves "the current commit". Line 199 warns only for results that record "a commit other than `none`", so the warning stays off after Git works again. The required message covers only "changes since the saved results", not the result being saved now.

## 4
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:80
- claim: When the linter reports an error after `README.md` was replaced, step 10 gives two contradictory messages (left over from E2).
- evidence: `state.md:227-228` treats "the linter reports an error" as a failed write, even when `README.md` already matches the draft. Lines 80-81 then allow "written but not committed", because it was written and matches, and also require "the draft is not published", because the write failed. The second message is wrong about the file on disk.

## 5
- severity: Suggestion
- location: skills/grfp/references/state.md:229
- claim: If `README.md` is published but updating `5-record.md` or deleting the baseline file then fails, no rule requires telling the author that `README.md` has already changed.
- evidence: Step 4 requires "whether `README.md` was changed" only "If the write failed", meaning the `README.md` write in step 3. A failure in `.grfp/` falls under lines 133-134, which require only the file, the error and "what was not saved", and forbid reporting success.

## 6
- severity: Suggestion
- location: skills/grfp/references/state.md:160
- claim: A baseline copy that failed partway is trusted by the next run as the original `README.md`.
- evidence: Lines 133-134 stop on a failed copy but do not remove the partial file. Lines 160-161 then say that if `README.baseline.new.md` exists, "keep it". Unlike publishing, the copy is never compared with `cmp`. It later becomes `README.baseline.md`, which lines 230-231 present to the author as "the copy from the start of the run".

## 7
- severity: Suggestion
- location: skills/grfp/references/state.md:217
- claim: A `--restart` that fails partway leaves state split between `.grfp/` and the archive, with no instruction to say what was moved, where it is, or how to finish.
- evidence: The row says only "move everything except `.gitignore` and `archive/` to `archive/<timestamp>/`". The general rule at lines 133-134 asks for "what was not saved", which does not describe a move. If `1-facts.md` could not be moved, the next plain `grfp` run finds it approved and continues from state that the author asked to discard.

## 8
- severity: Suggestion
- location: skills/crystal-ball/SKILL.md:82
- claim: The GitHub issues check is skipped silently when the issues cannot be read.
- evidence: "User-requested features (check GitHub issues if accessible)" has no instruction to report a failed lookup, and the output template at lines 89-99 has no place for one. The author cannot tell "no requests found" from "issues were not read" when approving the roadmap.

## Earlier findings
- E2: partly - step 10 now says `README.md` is written only if it was written and matches, and handles a decline or failed write, but a linter error after a matching write gives contradictory messages (finding 4).
- E3: resolved - publishing step 4 now requires the error, whether `README.md` was changed, and that `README.baseline.md` holds the copy from the start of the run.
- E4: resolved - lines 133-134 now cover any failed write, copy, delete or move in `.grfp/`: stop, name the file, show the error, say what was not saved, and do not continue. Findings 5 to 7 are narrower gaps in specific recovery cases.
- E5: partly - other Git failures must now be shown with the consequence, but `-q` hides the error for a broken `HEAD` (finding 2), and results saved during a failure lose the warning for good (finding 3).
