# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-30

A rewrite of the workflow in this fork of
[povvo/claudikins-github-readme-for-perfectionists](https://github.com/povvo/claudikins-github-readme-for-perfectionists).

### Upgrading

- Installs from this fork at 3.1.0 do not see 2.0.0 as an update, because the version number is lower. Remove the plugin
  with `claude plugin uninstall claudikins-grfp`, then install it again as the README says.
- The original plugin has the same name. Remove it the same way before you install this one.

### Added

- Progress is saved in a `.grfp/` folder in your project, which Git ignores. You can quit at any approval and go on in a
  new session with `/claudikins-grfp:grfp --resume`. `--status` shows the progress, and `--restart` archives it.
- Each phase waits for your approval. `README.md` changes only after you approve the draft, and your own edits are not
  replaced without asking.
- A style checker, `scripts/grfp-lint.mjs`, finds banned words, em dashes and other style errors. It needs Node.js 20 or
  later. A hook runs it on the draft each time the draft is saved.
- Every number, comparison and compatibility claim needs a saved source. Claims without one are left out and listed.
- Security findings, and roadmap items that you do not mark public, stay out of the README.
- Five evaluations in `evals/`, and CI for the checker tests and the plugin validation.

### Changed

- A second Claude agent, `voice-critic`, argues against the README's angle. Gemini did this before.
- `think-tank` finds and reads comparable READMEs with Claude Code's own web tools.
- The plugin installs from this repository, as `claudikins-grfp@grfp`.

### Removed

- Gemini and the tool-executor plugin are no longer needed or used.
- The files in `commands/` are gone: `grfp`, `deep-dive`, `crystal-ball`, `brain-jam`, `think-tank` and `pen-wielding`. The
  skills with the same names replace them, so type the full name, such as `/claudikins-grfp:deep-dive`.

---

## [1.1.1] - 2026-01-20

### Fixed

- All 5 skill descriptions CSO-optimized (now start with "Use when...")
- Standardized plugin.json metadata format

---

## [1.1.0] - 2026-01-19

### Added

- **style-guide.md**: Humanisation Patterns section with tone/voice, confidence framing, and narrative techniques
- **style-guide.md**: Reusable Phrase Templates section with intro, transition, conclusion, and warning phrases
- **style-guide.md**: "Instead of X, Write Y" table for practical rewrites
- **structural-templates.md**: Results Table, Learnings Table, and Executive Summary Block templates
- **structural-templates.md**: Risk Table and Timeline Table templates
- **structural-templates.md**: Feature-Benefit-HowTo Table template
- **structural-templates.md**: Do/Don't Patterns section with standard and table formats
- **visual-engineering.md**: ASCII Visualisations section with status indicators, progress bars, and funnels
- **anti-patterns.md**: Writing Anti-Patterns section (passive voice, hedging, corporate-speak, etc.)
- **anti-patterns.md**: Research Anti-Patterns section (assuming needs, skipping testing, etc.)
- **anti-patterns.md**: Extended Quality Checklist with 4 new items
- **think-tank/SKILL.md**: Validation Methodology section with SMART Check and Insight-to-Action linking
- **deep-dive/references/what-to-extract.md**: Research Parameters Template
- **deep-dive/references/what-to-extract.md**: Insight-to-Action Linking table

### Changed

- **pen-wielding/SKILL.md**: Updated Step 2 to reference new content in governance files
- **pen-wielding/SKILL.md**: Added archive reference note for influencer-skills-synthesis.md

### Archived

- **influencer-skills-synthesis.md**: Marked as archived with integration mapping header

## [1.0.0] - 2026-01-14

### Added

- Initial release
- Five-skill GRFP pipeline: deep-dive, crystal-ball, brain-jam, think-tank, pen-wielding
- Anti-Slop style guide with banned words
- Structural templates for CLI, library, and framework projects
- Visual engineering guidelines
- Anti-patterns documentation
- Gemini integration for brain-jam sessions
