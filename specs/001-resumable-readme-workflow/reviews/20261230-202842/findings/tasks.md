# Findings: tasks

## Partial

- **T011** — The task requires `cmp -s` when publishing. `skills/pen-wielding/SKILL.md:78` delegates publishing to `skills/grfp/references/state.md:236`, which specifies plain `cmp`. A mismatch can print the first differing byte and line. I searched both files and the other skills for `cmp -s`. The shared rule matches `specs/001-resumable-readme-workflow/contracts/state.md:166`, which also uses plain `cmp`.

## Found

- **T001** — `.specify/memory/constitution.md:85` shows version 2.0.0. The Sync Impact Report comment is absent. Commit `8976f42` includes the feature tasks and explains the changes.
- **T002** — `.claude-plugin/plugin.json:4` and `.claude-plugin/plugin.json:7` show the version, author and fork URLs. The manifest omits email, engines and Gemini.
- **T003** — `.claude-plugin/marketplace.json:2` and `.claude-plugin/marketplace.json:8` identify the marketplace, owner, plugin and local source.
- **T004** — `LICENSE:3` retains the original copyright and adds the 2026 line immediately below.
- **T005** — Commit `aef0ba6` records strict validation and installation with an empty configuration directory. `LICENSE:3` shows both lines.
- **T006** — `skills/grfp/references/state.md:12`, `skills/grfp/references/state.md:32` and `skills/grfp/references/state.md:70` cover files, frontmatter and transitions. The reference is self-contained.
- **T007** — Both obsolete directories are absent. `skills/grfp/SKILL.md:16` lists the phase skills and `skills/grfp/references/state.md:1` is the replacement reference. Commit `4909d53` records the removal.
- **T008** — `skills/grfp/SKILL.md:4` and `skills/grfp/SKILL.md:22` define the arguments and disk-based dispatch.
- **T009** — `skills/deep-dive/SKILL.md:26` and `skills/deep-dive/SKILL.md:30` cover saving, approval and fact provenance. `skills/deep-dive/references/what-to-extract.md:9` holds detection checks and `skills/deep-dive/references/what-to-extract.md:228` holds the single template.
- **T010** — `skills/crystal-ball/SKILL.md:21` and `skills/crystal-ball/SKILL.md:88` cover approved facts, saved roadmap, public selection and approval.
- **T012** — The commands at `skills/grfp/SKILL.md:16`, `skills/deep-dive/SKILL.md:73`, `skills/crystal-ball/SKILL.md:116` and `skills/grfp/references/state.md:121` use the required prefix and resolve to skill names. The six skill manifests each declare a distinct name. The repository evidence establishes the command targets and skill count. The reinstall and live listing were not independently verified.
- **T013** — Commit `4909d53` records the trash-cli run, hand-made approvals, all item 2 cases from `specs/001-resumable-readme-workflow/quickstart.md:56` and the follow-up command fix. The phase 5 summary appears at `skills/pen-wielding/SKILL.md:78`.

## Counts

| Missing | Partial | Unverifiable | Found |
| ---: | ---: | ---: | ---: |
| 0 | 1 | 0 | 12 |
