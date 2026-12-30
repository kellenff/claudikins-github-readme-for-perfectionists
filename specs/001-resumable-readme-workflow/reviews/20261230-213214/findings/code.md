# Findings: code

## 1
- severity: Important
- location: skills/grfp/references/state.md:241
- claim: An edit made to `README.md` between the change check and the Read in publishing step 3 is overwritten without asking.
- evidence: Step 3 first checks whether the file changed since step 2, and only then says "If it exists, read it with the Read tool now. Then write it from the draft". Nothing says to compare what that Read returned with what step 2 compared. The Write tool only rejects changes made after the Read, so an edit that lands after the check but before the Read counts as already read and is replaced. The later `cmp` matches the draft, so the loss is not noticed. FR-011 requires any change since the run started to be detected and asked about. The window is short (one tool call). Fix: read the file first, then do the change check, then write. Confidence 80.

## Earlier findings
- J1: resolved - after a successful Write, `cmp` exit 1 now leads to showing the difference and asking; `cp` runs only if the author agrees, and a further change is shown and asked about again (lines 243-248). Finding 1 is a different window, before the Write.
- J2: resolved - step 3 now names "changed, appeared or disappeared since step 2" and repeats step 2, which asks about a deleted file (lines 239-242).
- J3: resolved - the phase's own unreadable result is renamed before any later result is touched, so it stays missing and the phase runs again even if a later write fails (lines 133-138).
- J4: resolved - an unreadable `README.draft.md` makes phase 5 damaged, and choosing a phase requires both files to be readable (lines 62, 87-88).
- J5: resolved - an unreadable `declined-commits` is named with its error and stops the run when it decides the warning; `--status` shows the error without stopping (lines 214-215).
