# Findings: code

## 1
- severity: Important
- location: skills/grfp/references/state.md:226
- claim: Publishing never says to read `README.md` before the Write tool replaces it, so a recoverable tool error becomes a failed publish.
- evidence: Claude Code's Write tool fails on an existing file that was not read in the session, or that changed after it was read. Step 2 (line 224) only requires finding out whether `README.md` differs, which `cmp` or `diff` can do without the Read tool, and a resumed draft skips the drafting steps. Step 3 then says that if the write "is refused or fails, go to step 5 and never write the file another way", with no exception for this error. A resumed draft, or an author edit that the author has just agreed to replace, can therefore end as "publishing is not finished" although the file is writable. The same gap affects replacing `private-roadmap.md` on a phase 2 re-run (line 188), where line 133 stops the run on any failed write. Fix: require reading an existing target with the Read tool immediately before replacing it, and after the author's answer in step 2.

## Earlier findings
- F1: resolved - step 3 sends a refused or failed write to step 5 and forbids writing the file another way; `cp` is used only when the write succeeded and the files still differ.
- F2: resolved - line 138 now deletes the old baseline only "if there is one", so a first run without a README has no failing delete.
- F10: resolved - the template line is now `[command, export or route]: [what it does]`, so each entry point has its name.
- F11: resolved - `failed` (not decided yet) is now a command status, separate from `failed-kept`, and is not allowed when approval is requested.
- F12: resolved - "Research Parameters" and the section mapping were removed from the checklist, so nothing asks for them without a place to save them.
