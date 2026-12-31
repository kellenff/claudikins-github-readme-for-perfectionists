# Findings: recheck

## Verdicts
- F02: resolved - evals/no-invented-metrics/case.yaml:36 explicitly fails invented output totals and permits placeholders.
- F13: resolved - specs/001-resumable-readme-workflow/quickstart.md:27-31 accurately lists the five cases. Only phases 1 and 3 have automated approval checks.
- F14: partly resolved - evals/no-invented-metrics/case.yaml:59 and evals/private-stays-private/case.yaml:67 passed all four probes on JSON-encoded inputs. Both missed raw `git -C a\ b commit` because the escape branch requires two backslashes.
- F15: resolved - skills/grfp/references/state.md:238-243 limits the offer to phase 1 in this scenario and records a decline before phase 2 runs.
- N1: resolved - scripts/grfp-lint.mjs:508-512 scans the two headings separately. The original pair produced no error and a closed strike in the first heading produced the expected error.
- N2: resolved - skills/think-tank/references/scoring-rubric.md:63-65,198 defines no total for zero scores, requires another candidate and permits missing scores on the sheet.
- N3: resolved - skills/pen-wielding/SKILL.md:72-82 checks every figure on resume and requires a saved source or removal.
- N4: resolved - specs/001-resumable-readme-workflow/spec.md:185,239 allows the partial notice and research.md:41 explicitly includes partial completion.
- N5: resolved - skills/grfp/references/state.md:173-176 explicitly preserves the old commit for a single-change re-run.
- N6: resolved - skills/pen-wielding/SKILL.md:72-74 stops on any checksum failure before the retry path.
- N7: resolved - skills/pen-wielding/references/structural-templates.md:100-103 shows section links in the hero and distinguishes them from the contents list.

## New findings
### 1
- severity: Important
- location: skills/think-tank/SKILL.md:55
- claim: The new zero-score rule allows fewer than five scores even when five comparable READMEs open.
- evidence: If five of ten candidates open and one yields only an inconclusive summary, scoring-rubric.md:59-65 excludes it. The skill and contracts/skills.md:79-81 allow stopping with four scores. spec.md:95,196 permits fewer only when fewer than five open. data-model.md:78 also requires an explanation only when fewer than five were read.
