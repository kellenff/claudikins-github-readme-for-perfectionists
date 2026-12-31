# Data Model: GRFP v2.0.0

All state is in `.grfp/` at the project root. Rules for reading and writing it are in
[contracts/state.md](./contracts/state.md).

## Files

| File | Entity | Written by | Read by |
| --- | --- | --- | --- |
| `.gitignore` | Contains `*` | the running skill, before any other file in `.grfp/` | Git |
| `1-facts.md` | Facts | `deep-dive` | phases 2 to 5 |
| `2-roadmap.md` | Roadmap; public items only once approved | `crystal-ball` | phases 3 and 5 |
| `private-roadmap.md` | Items not marked public | `crystal-ball` | `crystal-ball` only |
| `private-findings.md` | Private findings | `crystal-ball`, by renaming the file below | the author |
| `private-findings.new.md` | Findings of an audit in progress | `security-auditor` | `crystal-ball` reads the count line only |
| `3-angle.md` | Angle | `brain-jam` | phases 4 and 5 |
| `4-blueprint.md` | Blueprint | `think-tank` | phase 5 |
| `5-record.md` | Phase 5 record | `pen-wielding` | `grfp`, `pen-wielding` |
| `README.draft.md` | Draft, README text only | `pen-wielding` | `pen-wielding`, linter |
| `<name>.unreadable-<YYYYMMDD-HHMMSS>` | A result, draft or baseline that could not be read, set aside when its phase saved again | any phase | the author |
| `README.baseline.md` | `README.md` as it was when the run started | `pen-wielding` | `pen-wielding` |
| `README.baseline.new.md` | Same, for a run with no saved draft yet | `pen-wielding` | `pen-wielding` |
| `README.baseline.tmp.md` | Unfinished copy of `README.md`; never compared or reused | `pen-wielding` | nobody |
| `README.baseline.absent` | Empty; used instead when there was no `README.md` | `pen-wielding` | `pen-wielding` |
| `declined-commits` | Commits for which a refresh was declined, one per line | any phase, `grfp` | any phase, `grfp` |
| `archive/<YYYYMMDD-HHMMSS>/` | State moved by `--restart` | `grfp` | nobody |

## Phase result frontmatter

Used by the five numbered files. The linter's hook also reads `status` from `5-record.md`.

| Field | Values | Validation |
| --- | --- | --- |
| `phase` | the skill name | must match the file |
| `status` | `draft`, `approved`, `outdated` | any other value is damage |
| `commit` | full commit hash, `none`, or `unknown` (Git failed, or the commit at the start of the run is not known) | must be present |
| `updated` | `YYYY-MM-DD` | must be a date |

`5-record.md` adds:

| Field | Values |
| --- | --- |
| `checked` | `yes`, `no`, or `no-agreed` (the author agreed to continue unchecked); always about the current draft text |
| `baseline` | `file` or `absent` |

A result that exists but cannot be read is damaged, never missing. So is one with a missing or invalid field, a record
without a draft, or a draft without a record. An unreadable `README.draft.md` makes the phase 5 result damaged too.

## Status transitions

| From | Event | To |
| --- | --- | --- |
| missing, damaged, outdated | phase saves its result | `draft` |
| `draft` | author asks for changes | `draft`, shown again |
| `draft` | author approves (phase 5: and `README.md` is written) | `approved` |
| `draft`, `approved` | phase is run again and saves | `draft` |
| `approved` | author asks for changes | a re-run, so `outdated`, then `draft` |
| `draft`, `approved` | an earlier phase saves a new draft | `outdated` |
| `draft`, `approved` | its own re-run starts saving | `outdated`, then `draft` in the next step |

Revising a waiting draft in reply to the author is not a new run. Later results are already outdated by then.

## Bodies

**Facts**: project type, stack, value proposition, dependencies, entry points, CI, documentation state,
friction report, missing information, and prompt-history themes if the author agreed. Each fact has a
source (`file:line`, command output or author) and a confidence of high, medium or low.

**Roadmap item**: title, category (performance, debt, feature, community), location, reason, impact, and
`Public: yes` or `no`. The default is `no`. Security items never appear here.

**Private finding**: `file:line`, type, and advice. Never a value. Line 1 of the file is `findings: N`.

**Angle**: answers to the three questions, debate rounds, three options, the choice, voice and position, the
critic's strongest objection, and what changed because of it.

**Blueprint**: section plan, badges with what each states, visual plan, and exemplars. Each exemplar has a
URL, date read, dimension scores (each a number or `not checked`) and total. If fewer than five were read, it says how many and why.

**Phase 5 record**:

- *Evidence*: claim, source, and where it came from. Holds figures the author supplied while drafting.
- *Commands*: command, `passed`, `failed` (not decided yet), `failed-kept`, `not-run` (the author declined) or
  `not-asked`. None is `failed` or `not-asked` when approval is requested.
- *Exemptions*: each allowed word or disabled region, and that the author agreed.
- *Omitted claims*: each claim left out for lack of a source, and what source would support it.

## Banned-word entry (`lexicon.json`)

An array of 15 objects: `word` (display name), `forms` (every form to detect, lower case) and
`replacements`. A hyphen in a form also matches any run of spaces and tabs with at most one line
break, so a phrase wrapped over two lines is found, but not one split by a blank line. The replacements for "Elevate" are "Improve" and
"Optimize", without today's demand for a metric (FR-015). Those for "Cutting-edge" are
"Modern" and "Current", without "2025-compatible" (FR-036).

| Word | Forms besides the word |
| --- | --- |
| Delve | delves, delved, delving |
| Tapestry | tapestries |
| Seamless | seamlessly, seamlessness |
| Unleash | unleashes, unleashed, unleashing |
| Elevate | elevates, elevated, elevating |
| Landscape | landscapes, landscaped, landscaping |
| Testament | testaments |
| Foster | fosters, fostered, fostering |
| Spearhead | spearheads, spearheaded, spearheading |
| Game-changer | game-changers, game-changing |
| Robust | robustly, robustness |
| Navigating | navigate, navigates, navigated |
| Leverage | leverages, leveraged, leveraging |
| Cutting-edge | none |
| Empower | empowers, empowered, empowering |

## Style finding

`line` (1-based), `rule`, `severity` (`error` or `warning`), `message`. Sorted by line, then rule, then
position. See [contracts/linter.md](./contracts/linter.md).
