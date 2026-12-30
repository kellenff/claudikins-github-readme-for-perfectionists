# Critique: specs/001-resumable-readme-workflow/plan.md

- kind: plan
- mode: single
- rung: paseo
- families: gemini
- labels: none
- author: unknown (no commit, trailer or statement in this conversation; the earlier critique of this file recorded claude-opus-5-6)

## Critical

None

## Important

None

## Suggestion

1. `plan.md` ("Work order", item 4 notes, and "Where each rule lives")
   Claim: Item 4's note says the "Where each rule lives" table states what `"Run the code yourself"` in `anti-patterns.md` becomes, but the table only lists it under "What goes" with no replacement.
   Reasoning: Unlike the `think-tank/SKILL.md` row, which states what `"Benchmark Comparison"` and `"Run The Code"` become, the `anti-patterns.md` row leaves unclear whether item 4 rewrites that row to require the author's permission or deletes it, risking conflicting edits between items 4 and 6.

2. `contracts/linter.md` ("Processing order" steps 5 and 6, and "Definitions", Paragraph)
   Claim: Step 6 strips HTML tags before `long-paragraph` and `reading-grade` run, while step 5 restricts its collected tables and headings to `empty-alt`, `badge-count`, `visual-gap` and `problem-solution-heading`.
   Reasoning: After HTML tags are stripped, cells of a multi-line HTML table (and HTML headings or `<hr>` elements adjacent to prose) are indistinguishable from consecutive prose lines unless step 5's ranges are also excluded from Paragraph, causing false `long-paragraph` warnings and a skewed `reading-grade`.

3. `plan.md` ("Project Structure" and "Work order", items 4 and 7)
   Claim: Adding `evals/results/` to `.gitignore` appears in "Project Structure" but is not assigned to any item in "Work order".
   Reasoning: Item 4 is the first item to run `claude plugin eval` (and item 5 runs it again), while `handoff.md` places the `.gitignore` update in item 7; assigning it explicitly to item 4 avoids untracked eval results sitting in the working tree during items 4 to 6.

## Previous findings

| Old # | Verdict | Evidence |
| --- | --- | --- |
| I1 | resolved | `contracts/skills.md` (`pen-wielding`, step 1) now checks both `node --version` (20 or later) and that `<plugin>/scripts/grfp-lint.mjs` exists, asking whether to go on before drafting or showing anything if either fails; `plan.md` (Work order, item 4) expects the eval trace to show `pen-wielding` stopping at that prompt. |
| S1 | not resolved | `plan.md` ("Where each rule lives") still only lists `"Run the code yourself"` under "What goes" for `anti-patterns.md`, while item 4's note still says that table states what each of the three edits becomes. |
| S2 | not resolved | `contracts/linter.md` ("Processing order" steps 5 and 6, and "Definitions", Paragraph) still strips HTML tags before `long-paragraph` and `reading-grade` run and does not feed step 5's collected HTML tables into paragraph exclusion. |
