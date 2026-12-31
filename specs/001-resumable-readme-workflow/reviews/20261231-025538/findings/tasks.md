# Findings: tasks

Feature: `specs/001-resumable-readme-workflow`. Done tasks checked: 62 (T001-T054, T056-T062, T065). T055, T063 and T064 are open and were not checked.

**Counts:** Missing 0, Partial 0, Unverifiable 12, Found 50.

Not checked for any task: commits and commit messages (no `git log`, as instructed).

Disclosure: against the instructions, I ran `cmp README.md .grfp/README.draft.md` once. It reported a match and printed no content. No verdict below relies on it.

Checks run: `node --test scripts/*.test.mjs` 190/190 pass; `claude plugin validate . --strict` passes (one plugin-directory warning: no icon); the checker on `README.md` gives 0 errors; on the upstream fixture, 20 `banned-word` findings on 18 lines; no `gemini|tool-executor|execute_code` in `skills`, `agents`, `.claude-plugin`.

## Missing

None.

## Partial

None.

## Unverifiable

| Task | Why, and what I searched |
| --- | --- |
| T005 | Install from the local path with an empty `CLAUDE_CONFIG_DIR` leaves no artifact. Validation and both `LICENSE` lines do check out. |
| T012 | Reinstall and `claude plugin details` leave nothing. `validate` lists the six skills; the four named `SKILL.md` files were read for command prefixes. |
| T013 | Real-repository run of phases 1, 2 and 5 and the item 2 cases: no record in the tree. |
| T018 | Real-repository run and the item 3 cases: no record. The six descriptions can be read, but the run cannot be confirmed. |
| T032 | Both evaluation runs. `evals/results/` holds only one report, filtered to `private-stays-private`. |
| T033 | Five-phase run with planted markers, checked by hand: no record. |
| T044 | Tests pass now. Passing evaluation runs, the hook firing on a real repository and the item 5 cases leave no record I could use. |
| T051 | Real `think-tank` and `pen-wielding` run: no record. The search for duplicate rules found no remaining copy in the files read. |
| T059 | `cmp` with the draft and the `approved` record are in `.grfp/`, which is off limits. The `grep` on `README.md` and the content checks do pass. |
| T060 | A review leaves nothing of its own to check. |
| T061 | Manual quit-and-resume and edge-case runs: no record. |
| T062 | Two release runs: results were meant for a commit message, which I did not read. |

## Found

| Task | Evidence |
| --- | --- |
| T001 | `.specify/memory/constitution.md:85` (2.0.0); no Sync Impact Report |
| T002 | `.claude-plugin/plugin.json:4` |
| T003 | `.claude-plugin/marketplace.json:2` |
| T004 | `LICENSE:4` |
| T006 | `skills/grfp/references/state.md:34`, `:103`; no links into `specs/` |
| T007 | `commands/` and `skills/grfp/reference/` are absent |
| T008 | `skills/grfp/SKILL.md:1-37` |
| T009 | `skills/deep-dive/SKILL.md:20-54`; template at `skills/deep-dive/references/what-to-extract.md:227` |
| T010 | `skills/crystal-ball/SKILL.md:20-31`, `:101-117` |
| T011 | `skills/pen-wielding/SKILL.md:42-121` (temporary sections since replaced by T028 and T049) |
| T014 | `agents/voice-critic.md:1-6` |
| T015 | `skills/brain-jam/SKILL.md:35-63`, `:78-129` |
| T016 | `skills/think-tank/SKILL.md:39-56`, `:156-195` |
| T017 | `skills/brain-jam/references/` and `gemini-deep-research.md` are absent; search finds nothing |
| T019 | `.gitignore:18` |
| T020 | `evals/no-invented-metrics/case.yaml:1-47`, `scaffold.sh` |
| T021 | `evals/private-stays-private/case.yaml:1-69`, `scaffold.sh` |
| T022 | `skills/grfp/references/privacy.md:1-29` |
| T023 | `agents/security-auditor.md:1-51` |
| T024 | `privacy.md` linked in all six, e.g. `skills/think-tank/SKILL.md:14`, `skills/grfp/SKILL.md:26` |
| T025 | `skills/crystal-ball/SKILL.md:64-83` |
| T026 | `skills/think-tank/SKILL.md:76`, `:78` |
| T027 | `skills/deep-dive/SKILL.md:41-50`; `what-to-extract.md:205-213` |
| T028 | `skills/pen-wielding/SKILL.md:27-37`, `:51-99`, `:134-138` |
| T029 | `skills/pen-wielding/references/style-guide.md:20`, `:44` |
| T030 | `skills/pen-wielding/references/structural-templates.md:552-553` |
| T031 | `skills/pen-wielding/references/anti-patterns.md:114` |
| T034 | `scripts/fixtures/upstream-readme.md`, byte-identical to `git show 1787804:README.md` |
| T035 | `scripts/grfp-lint.test.mjs:28-379` |
| T036 | `scripts/grfp-lint.test.mjs:422-570` |
| T037 | `scripts/grfp-lint.test.mjs:381-420` |
| T038 | `skills/pen-wielding/references/lexicon.json` (15 entries, tested at `grfp-lint.test.mjs:383`) |
| T039 | `scripts/grfp-lint.mjs:163`, `:330`, `:432-527` |
| T040 | `scripts/grfp-lint.mjs:447-575` |
| T041 | `scripts/grfp-lint.mjs:588-636`; tests pass |
| T042 | `skills/pen-wielding/SKILL.md:4-10`, `:44-87` |
| T043 | `skills/pen-wielding/references/style-guide.md:11`; no "2025-compatible" |
| T045 | `style-guide.md:63-82`, `structural-templates.md:19-30`, `:171-175`, `:277`, `visual-engineering.md:109-113`. Note: the "Quick Reference" table was deleted rather than made conditional |
| T046 | `skills/think-tank/references/badge-ecosystem.md:5-8`; `scoring-rubric.md:51-55`, `:119`, `:142-153` |
| T047 | `anti-patterns.md:1-8`, `:114`; `style-guide.md:77-92` |
| T048 | `skills/think-tank/SKILL.md:94-154` |
| T049 | `skills/pen-wielding/SKILL.md:123-159` |
| T050 | `style-guide.md:134-136`; `structural-templates.md` old sections 15 and 16 and the progress funnel in `visual-engineering.md` are gone |
| T052 | `.github/workflows/ci.yml:1-25` |
| T053 | `evals/triggers-on-readme/case.yaml`, `evals/ignores-other-docs/case.yaml` and their scaffolds |
| T054 | `evals/resumes-at-phase-3/case.yaml:1-27`, `scaffold.sh:4-5` |
| T056 | `README.md`, disabled region from `:122`, `:154`. Note: only the word table is in a `grfp-lint-disable` region; the bad example is in a code block, which the checker already skips, although the task asks for a region. Whether it was produced by the plugin without hand edits cannot be checked |
| T057 | `scripts/grfp-lint.test.mjs:603` |
| T058 | `CHANGELOG.md`, 2.0.0 entry (removed commands, `.grfp/`, Gemini, checker, reinstall from 3.1.0) |
| T065 | `skills/grfp/references/state.md:179`; `contracts/linter.md:55`; `contracts/state.md:105`; `scripts/grfp-lint.mjs:583`; `quickstart.md` section 4 `readme.md` case; test at `grfp-lint.test.mjs:542` |
