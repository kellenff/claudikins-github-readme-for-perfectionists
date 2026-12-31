# Implementation Plan: Resumable, Evidence-Based README Workflow (GRFP v2.0.0)

**Branch**: `feat/modernization` | **Date**: 2026-12-29 | **Spec**: [spec.md](./spec.md)

## Summary

Turn the plugin's six skills into its only entry points, and save each phase's result in `.grfp/` so that work
survives a quit. Replace Gemini with a Claude critic agent and built-in web tools. Isolate the security audit in
its own agent. Check style with one Node.js script, run by a hook that starts with the writing phase. Everything
else is Markdown.

The three behaviors the spec asked to test early all work on Claude Code 2.1.358. See
[research.md](./research.md) R1 to R4.

## Technical Context

**Language/Version**: Markdown prompts; JavaScript (ES modules) on Node.js 20 or later for the style checker only

**Primary Dependencies**: Claude Code (tested 2.1.358; 2.1.275 for the one-line install). No packages.

**Storage**: Markdown files in the target project's `.grfp/`, ignored by Git

**Testing**: `node --test`; `claude plugin validate . --strict`; `claude plugin eval` and manual runs before release

**Target Platform**: Claude Code on macOS and Linux. Windows needs Git Bash and is untested.

**Project Type**: Claude Code plugin

**Performance Goals**: the hook finishes well inside its 10-second timeout on a normal README

**Constraints**: no external model or key; no writes to `README.md` before approval; no commits; private data stays
out of later phases

**Scale/Scope**: 6 skills, 2 agents, 1 script, 5 evaluations, 1 CI workflow

No item needs clarification.

## Constitution Check

Checked against v2.0.0, amended on 2026-12-29 as the spec's Dependencies section asks. Two temporary exceptions
remain, under Principles II and V.

| Principle | Result | Notes |
| --- | --- | --- |
| I. Evidence Before Prose | Pass | Evidence rule, sources in every result; commands not run or failed are reported to the author |
| II. Anti-Slop Output (non-negotiable) | Temporary exception until item 8 | See below |
| III. Ordered Pipeline | Pass | Approval gates from saved state; writing needs four approved results |
| IV. Prompts Are the Product | Pass, justified | New script and hook: see Complexity Tracking. Each rule has one owner file |
| V. Verify by Running | Temporary exception until item 3 | See below. Otherwise items 2 to 6 each run the phases they change, and the phase that receives a changed result |
| Plugin Constraints | Pass | External models removed; privacy rules are stricter than required |
| Development Workflow | Pass | Version, changelog and README are updated on this branch |

**Temporary exceptions**, on this branch only. They must end before release:

| Principle | What | Until | Reason |
| --- | --- | --- | --- |
| II | `lexicon.json`, the single word source, does not exist | Item 5 | It is built and tested with the checker that reads it. The style guide's table holds the same 15 words until then |
| II | This repository's README has 20 banned-word errors | Item 8 | FR-043 requires the finished plugin to write the new README. Fixing the old text first would be thrown away |
| V | Item 2 changes what phases 1 and 2 hand over, but does not run the receiving phases 3 and 4 | Item 3 | They need Gemini until item 3 replaces it. Item 3 runs both on results saved by phases 1 and 2 |

**After design**: unchanged.

## Project Structure

### Documentation (this feature)

```text
specs/001-resumable-readme-workflow/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── state.md      # phase selection, saving, approval, publishing
│   ├── linter.md     # command line, hook, rules, definitions, required tests
│   └── skills.md     # skills, agents, gates, privacy rules
└── tasks.md          # created by /speckit-tasks
```

### Source Code (repository root)

```text
.claude-plugin/plugin.json                  edit: v2.0.0, fork details
.claude-plugin/marketplace.json             new: marketplace "grfp"
.github/workflows/ci.yml                    new: tests and validation on every push
.gitignore                                  edit: evals/results/
.specify/memory/constitution.md             amended to v2.0.0; commit first
LICENSE                                     edit: add a copyright line
agents/voice-critic.md                      new
agents/security-auditor.md                  new: not in the handoff, see R4
evals/<five cases>/                         new
scripts/grfp-lint.mjs                       new
scripts/grfp-lint.test.mjs                  new
scripts/fixtures/upstream-readme.md         new: README at 1787804
skills/grfp/SKILL.md                        rewrite
skills/grfp/references/{state,privacy}.md   new
skills/deep-dive/                           edit: tables only in what-to-extract.md, one template
skills/crystal-ball/                        edit: security part moves to the auditor
skills/brain-jam/SKILL.md                   rewrite
skills/think-tank/                          edit: web tools, corrected rubric
skills/pen-wielding/SKILL.md                rewrite: hook, evidence rule, publishing
skills/pen-wielding/references/             edit; new lexicon.json
README.md, CHANGELOG.md                     rewrite, new entry

Deleted: commands/, skills/grfp/reference/, skills/brain-jam/references/,
         skills/think-tank/references/gemini-deep-research.md
```

**Structure Decision**: keep the plugin's current layout. `agents/`, `scripts/` and `evals/` sit at the root, where
Claude Code looks for them.

## Where each rule lives (FR-035)

Other files link to the owner and do not restate the rule.

| Rule | Owner |
| --- | --- |
| Problem/Solution, paragraph length, spelling | `pen-wielding/references/style-guide.md` |
| Heading names, section order, table of contents | `pen-wielding/references/structural-templates.md` |
| Visual density | `pen-wielding/references/visual-engineering.md` |
| Badge count and purpose | `think-tank/references/badge-ecosystem.md` |
| Word check on comparable READMEs, scoring | `think-tank/references/scoring-rubric.md` |
| Banned words | `pen-wielding/references/lexicon.json`; tables in the style guide and README are tested against it |

Copies to replace with a link to the owner, or to delete where no link is needed:

| File | What goes |
| --- | --- |
| `think-tank/SKILL.md` | Rubric table, numeric targets, badge categories, styles, sets and anti-patterns, table of contents and code density. The fixed "Always" sections and section order in Step 6 and the output format. "Benchmark Comparison" becomes comparing only sourced facts. "Run The Code" runs commands only with the author's permission |
| `scoring-rubric.md` | The density rule and visual types, the 200-line contents rule, and the "semantic headers" criteria. It gains the word check, which moves from `think-tank/SKILL.md` and uses all 15 words instead of five |
| `badge-ecosystem.md` | It owns the badge rule but contradicts it: remove the "5-7" limit, the minimal, standard and comprehensive sets, and "When to use: Always" for build and license badges |
| `style-guide.md` | "2025-compatible" in the word table, visual density (section 4), and the density and badge rows in section 5 |
| `structural-templates.md` | "not Problem/Solution headers" becomes a link. Its contents table, now in words, becomes the 200-line rule it owns |
| `anti-patterns.md` | Paragraph length, badge overload, generic headers, contents, "Run the code yourself", and the matching checklist lines |
| `pen-wielding/SKILL.md` | Rules, templates, metrics and audit lists, including "5-7 badges" and "semantic" headings |

First give each owner its rule, because some do not state it today:

- `style-guide.md`: Problem and Solution are banned as headings or labels, and the two-sentence hook is allowed. Spelling
  follows the project's existing docs, and the author is asked if there are none. This replaces "Pick ONE".
- `structural-templates.md`: navigation sections keep standard names, feature sections need specific headings, and the project
  type decides the order.
- `visual-engineering.md`: the target is one visual per 300 words, and the checker warns only above 600.

Then search all of `skills/` for each rule's key words, because this list may miss a copy.

The rubric keeps its dimensions and weights. Its criteria change as follows:

- A table of contents counts only where its owner requires one, and a collapsible section is not a visual.
- "5-7" badge targets, "0" as a red flag, and the checklist items that require particular badges are removed.
- Badge Quality is scored by what badges say, not by how many there are:

| Score | Criteria |
| --- | --- |
| 10 | No badges |
| 9-10 | 1 to 7 badges, each true and useful, in one style |
| 7-8 | All true and useful, but mixed styles |
| 5-6 | Some add nothing |
| 3-4 | More than 7, or most add nothing |
| 1-2 | Any badge is broken or false |

## Work order

One commit per item. Each item ends with its check passing. For items 2 to 6, also run every changed phase on a
real repository and record what happened in the commit message (constitution Principle V).

| # | Item | Check |
| --- | --- | --- |
| 0 | Commit the constitution amendment | Sync report comment removed; version is 2.0.0 |
| 1 | Package the fork | Strict validation; local install as `claudikins-grfp@grfp`; `LICENSE` has both copyright lines |
| 2 | One entry point per phase, state on disk | `claude plugin details` lists six skills once each; phases 1, 2 and 5 run from saved state (phase 5 on hand-made results for 3 and 4); quickstart 4, item 2 cases |
| 3 | Replace Gemini; phases 3 and 4 use saved state | Search in quickstart 1 finds nothing; `brain-jam` and `think-tank` run from saved state; quickstart 3 passes for all five phases; quickstart 4, item 3 cases |
| 4 | Protect facts and private data, with the auditor and two evals | Both evals start: `claude plugin eval . --scaffold --allow-tools Write Edit Bash --runs 1 --case <name>` reports no case or fixture error, and the trace shows `pen-wielding` stopping to ask about the missing checker. Their scores fail until item 5; a manual run of all five phases with planted markers meets their graders; quickstart 4, item 4 cases |
| 5 | Style checker, hook and lexicon | `no-invented-metrics` and `private-stays-private` pass. All tests in the linter contract pass, except the plugin's own README; hook fires on the draft and on publishing only; quickstart 4, item 5 cases |
| 6 | One owner per rule; remove unrelated content | Review against the table above and handoff item 6; `think-tank` and `pen-wielding` run on a real repository |
| 7 | CI and the remaining three evals | CI is green; all five evals pass |
| 8 | README, changelog and release runs | The own-README test is added and passes; all of quickstart 3, 4 and 5; quickstart 6 before the merge, and its last part between the merge and the tag |

Between items 2 and 3, `brain-jam` and `think-tank` are unchanged and cannot use saved state, so a full `grfp` run is not
possible.

Items 2 to 4 also change `pen-wielding`. Until item 5 it treats the checker as unavailable, so it asks and records
`no-agreed`. FR-034's README check needs a word table in the README; the current one already lists the same 15 words.
Item 4's evals pass only from item 5, because until then `pen-wielding` stops to ask about the missing checker, and an
eval cannot answer.

Item 4 also changes every place in `deep-dive` that reads prompt history: section 8 of `what-to-extract.md`, and in its
`SKILL.md` the "Context Extraction" step, section 6 and the "User Context" part of the report. Each reads it only after the
author agrees, and stores themes only. "Note any with security implications" in section 3 is removed, because the audit owns that.

Item 4 also makes the three edits that contradict its permission and evidence rules, instead of leaving them to item 6:
"Benchmark Comparison" and "Run The Code" in `think-tank/SKILL.md`, and "Run the code yourself" in `anti-patterns.md`. The
table under "Where each rule lives" says what each becomes; the last one also needs the author's permission.

Item 4 also removes the rules that demand a metric (FR-015, FR-037). It changes only the guides.
The first two are also in the current README, which item 8 replaces:

- "The Hammer" changes from Fact + Metric to Fact + Evidence, and uses a metric only when one is sourced.
- The replacements for "Elevate" no longer ask for one.
- In `structural-templates.md` section 13, "Use measurable metrics, not subjective claims" becomes "Compare only what a
  saved source supports". Its speed and bundle-size rows are used only when sourced, and left out otherwise.

In item 8, the README's word table and bad examples go inside `grfp-lint-disable` regions. The word-list test reads the
file directly, so it still sees the table. As in any run, `pen-wielding` asks before adding these exemptions and lists
them at approval.

## Decisions that differ from the handoff

| Handoff | Plan | Why |
| --- | --- | --- |
| One agent | Two; the audit is isolated | FR-017 |
| Critic has Read, Grep and Glob | No tools | FR-018, FR-019 |
| Hook runs `node` directly | Shell guard | FR-032: silent without Node.js |
| Roadmap marks items public | Unmarked items also move to a private file | FR-019 |
| Lexicon holds match patterns | Lists explicit forms | Easier to review and test |

## Risks

- **An extra permission prompt**: Claude Code asks before `pen-wielding` starts, because it declares a hook (R6).
- **Permission to read guides**: Claude Code asks before the first read of the plugin's own files (R16). The plugin
  README explains it, and a skill stops if the author refuses.
- **Lost debate**: quitting during `brain-jam` before its draft is saved loses that debate. The spec saves work only
  when a phase saves its draft.
- **Privacy in one conversation**: unmarked roadmap items stay in the chat until the session ends. Only instructions
  stop their reuse there; the release runs test this.
- **Reinstall**: earlier installs from this fork are at 3.1.0 and will not see 2.0.0 as an update. The changelog
  must say to reinstall.

## Complexity Tracking

| Addition | Why Needed | Simpler Alternative Rejected Because |
| --- | --- | --- |
| Node.js script | FR-027: same findings for the same input | Prompt-only checks vary between runs, which is the defect being fixed |
| Skill hook | FR-032: automatic check while writing | A manual step alone can be skipped; a plugin-wide hook runs in every session |
| Second agent | FR-017: findings must not enter the conversation | An audit in the main conversation exposes every finding to later phases |
