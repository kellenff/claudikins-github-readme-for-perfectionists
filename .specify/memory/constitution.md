# GitHub README for Perfectionists Constitution

## Core Principles

### I. Evidence Before Prose

Every claim in a generated README MUST trace to the target codebase, its history, the user, or
cited research. Commands shown as runnable MUST be run, or be marked as unverified. Metrics MUST
NOT be invented. Limitations MUST be stated where they affect the reader.

Rationale: a confident, wrong README costs the reader more than a missing one.

### II. Anti-Slop Output (NON-NEGOTIABLE)

Generated READMEs MUST contain none of the words banned in
`skills/pen-wielding/references/style-guide.md`, no em dashes, and no "The Problem / The Solution"
framing. The same rules apply to this repository's README. Text that quotes a banned word to ban
it or to show a bad example is exempt. That style guide is the single source of the word list.

Rationale: the plugin cannot enforce a standard that it fails.

### III. Ordered Pipeline

The phases run in this order: `deep-dive`, `crystal-ball`, `brain-jam`, `think-tank`,
`pen-wielding`. Each phase MUST produce a named output that the next phase consumes.
`pen-wielding` MUST NOT draft until all four earlier outputs exist. Nothing is written to the
user's `README.md` or committed without the user's approval.

Rationale: drafting before research produces the filler the plugin exists to remove.

### IV. Prompts Are the Product

The product is Markdown: commands, skills, and reference files. Rules MUST live in one place and
be referenced from elsewhere. A skill description MUST say when to use the skill. Detail that only
one step needs MUST go in that skill's `references/` directory. New runtime code or dependencies
MUST be justified in the plan.

Rationale: duplicated instructions drift apart, and the model then follows either one.

### V. Verify by Running

A change to a command or skill MUST be checked by running the affected phase against a real
repository and recording what happened. A change to a handoff MUST also run the receiving phase.
Reading the diff is not sufficient evidence that a prompt works.

Rationale: there is no test suite, and prompt behaviour is only visible at run time.

## Plugin Constraints

- The repository MUST remain an installable Claude Code plugin with a valid
  `.claude-plugin/plugin.json`.
- External tools such as Gemini via `claudikins-tool-executor` MUST stay optional. Each phase that
  uses one MUST work without it.
- Secrets and private user data found while analysing a codebase MUST NOT be copied into a README
  or sent to an external service without the user's explicit approval.

## Development Workflow

- Feature work follows Spec Kit: specify, plan, tasks, implement. Small fixes MAY skip it.
- Work happens on a branch and merges to `main`.
- A release MUST update the version in `plugin.json` and add a `CHANGELOG.md` entry, following
  Semantic Versioning.
- A change to user-visible behaviour MUST update `README.md` in the same branch.

## Governance

This constitution takes precedence over other development guidance in this repository.

- **Amendment**: change this file in a reviewed commit that states what changed and why.
- **Versioning**: MAJOR removes or redefines a principle, MINOR adds or materially expands one,
  PATCH clarifies wording.
- **Compliance**: each plan and code review MUST check the change against these principles. An
  exception MUST be written down with its reason in the plan or pull request.

**Version**: 1.0.0 | **Ratified**: 2026-12-29 | **Last Amended**: 2026-12-29
