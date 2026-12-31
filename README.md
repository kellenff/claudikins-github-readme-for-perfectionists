<p align="center">
  <img src="assets/banner.png" alt="Claudikins: GitHub README for Perfectionists. A pixel-art cube types at a desk while pages fly around a library." width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/Claude_Code-plugin-5A67D8?style=flat-square" alt="Claude Code plugin">
</p>

# GitHub README for Perfectionists: a Claude Code plugin

**Human-in-the-loop README generation: Claude drafts, you decide what to keep.**

Generated READMEs state speeds, comparisons and features that nobody checked. This plugin, `claudikins-grfp`, writes or rewrites yours in five phases, and you approve each one. A script checks the style. Sourcing every number, comparison and compatibility claim is a rule the model is told to follow, so you review it.

It is a fork of [povvo/claudikins-github-readme-for-perfectionists](https://github.com/povvo/claudikins-github-readme-for-perfectionists).

## Contents

- [Installation](#installation)
- [What you see and decide](#what-you-see-and-decide)
- [What a run reports before you publish](#what-a-run-reports-before-you-publish)
- [The style check is a script](#the-style-check-is-a-script)
- [Five phases, saved as you go](#five-phases-saved-as-you-go)
- [When NOT to Use This](#when-not-to-use-this)
- [Limits](#limits)
- [Roadmap](#roadmap)
- [License](#license)

## Installation

You need:

- Claude Code 2.1.275 or later for the one-line install. Version 2.1.358 is the tested one.
- Node.js 20 or later for the style check. Without it, the plugin asks whether to go on with an unchecked draft.

The original plugin has the same name. If you have it, remove it first:

```bash
claude plugin uninstall claudikins-grfp
```

Then install this one from inside Claude Code:

```bash
/plugin install claudikins-grfp --marketplace kellenff/claudikins-github-readme-for-perfectionists
```

On an older Claude Code, use two steps:

```bash
/plugin marketplace add kellenff/claudikins-github-readme-for-perfectionists
/plugin install claudikins-grfp@grfp
```

Ask Claude to write a README, or start it yourself:

```bash
/claudikins-grfp:grfp
```

You can quit at any point. `/claudikins-grfp:grfp --resume` goes on from your saved progress, `--status` shows it and `--restart` begins again.

## What you see and decide

| Stop             | What you see                                | What you decide                              |
| ---------------- | ------------------------------------------- | -------------------------------------------- |
| Prompt history   | A question naming `~/.claude/history.jsonl` | Whether Claude may read it for this project  |
| Facts            | What was found, and what is missing         | Whether the facts are right                  |
| Roadmap          | Possible improvements                       | Which items may be public                    |
| Angle            | A debate with a critic, then three options  | How the README presents your project         |
| Section plan     | Sections, badges and comparable READMEs     | Whether the plan is right                    |
| Commands         | What each command in the draft would do     | Which may run                                |
| Draft            | The text and the report below               | Whether `README.md` changes                  |

The plugin is told never to commit. That is your step.

Claude Code also asks for permission before the writing phase starts, because it adds a hook, and when a guide file is first read. Depending on your permission mode, it can also ask before file writes, commands and web pages.

You can approve without reading. An approval does not verify the output.

## What a run reports before you publish

This is condensed from the run that wrote this README:

```text
Check result:       checked, 0 errors, 0 warnings
Exemptions:         1 (the banned-word table)
Commands not run:   - claude plugin uninstall
                    - /plugin install (both forms)
                    - /plugin marketplace add
                    - /claudikins-grfp:grfp, with and without
                      --resume, --status and --restart
Failed but kept:    none
Claims left out:    - The oldest Claude Code version that works
                      (needs: a test on older versions)
                    - How long a run takes and what it costs
                      (needs: a measured run)
                    - That it works on Windows or Linux
                      (needs: a test on each)
```

## The style check is a script

The script checks style, not facts. It runs on each Write or Edit of the draft and hands errors back to the model. It cannot block a write.

Take this labeled bad example, saved as `sample.md`:

```markdown
# Problem

This robust tool lets you delve into your logs — in a seamless way.
```

Running the checker on it from a clone of this repository gives:

```bash
node scripts/grfp-lint.mjs sample.md
```

```text
sample.md:1 error problem-solution-heading "Problem" as a heading says nothing. Name what the section shows
sample.md:3 error banned-word "robust" is a form of the banned word "Robust". Instead: Fault-tolerant, Atomic, Idempotent
sample.md:3 error banned-word "delve" is a form of the banned word "Delve". Instead: Analyze, Investigate, Query, Check
sample.md:3 error banned-word "seamless" is a form of the banned word "Seamless". Instead: Compatible, Integrated, Automated
sample.md:3 error em-dash Em dash. Use a hyphen, a colon or a new sentence
5 errors, 0 warnings, grade 4.0
```

Errors are banned words, em dashes, images without alt text, headings that only say "Problem" or "Solution", and an unclosed disabled region. Warnings cover more than 7 badges, paragraphs over 4 sentences, over 600 words without a visual and a reading grade above 12.

The 15 banned words, in all their forms:

<!-- grfp-lint-disable -->
| Word         | Use instead                            |
| ------------ | -------------------------------------- |
| Delve        | Analyze, Investigate, Query, Check     |
| Tapestry     | Network, Stack, System, Graph          |
| Seamless     | Compatible, Integrated, Automated      |
| Unleash      | Execute, Run, Enable, Start            |
| Elevate      | Improve, Optimize                      |
| Landscape    | Delete the sentence                    |
| Testament    | Proof, Demonstration, Example          |
| Foster       | Encourage, Allow, Enable               |
| Spearhead    | Lead, Direct, First to implement       |
| Game-changer | Solves [specific problem]              |
| Robust       | Fault-tolerant, Atomic, Idempotent     |
| Navigating   | Using, Working with, Handling          |
| Leverage     | Use, Apply, Employ                     |
| Cutting-edge | Modern, Current                        |
| Empower      | Allow, Enable, Let                     |
<!-- grfp-lint-enable -->

## Five phases, saved as you go

| Phase           | What it does                                                    |
| --------------- | --------------------------------------------------------------- |
| `deep-dive`     | Collects facts about your project, each with a source           |
| `crystal-ball`  | Runs a private security audit and proposes a roadmap            |
| `brain-jam`     | Debates the angle with a second Claude agent for three rounds or more |
| `think-tank`    | Scores comparable READMEs until it has five, or fewer if it cannot find five |
| `pen-wielding`  | Drafts, checks and, after you approve, writes `README.md`       |

Progress is saved in `.grfp/`, which Git ignores. If your commit has changed since a saved result, you get a warning and an offer to run that phase again. Security findings and roadmap items you keep private stay out of the README.

## When NOT to Use This

- **You want an unattended run.** Each phase stops for your approval.
- **You want full freedom of style.** The word list is fixed. You can allow a word in one file, but not change the list.
- **You do not use Claude Code.** For a command-line generator, see [readme-ai](https://github.com/eli64s/readme-ai).

## Limits

- Tested on macOS with Claude Code 2.1.358. Windows and Linux were not tested.
- The time and cost of a run have not been measured.
- All five evaluations scored 1.0, and full runs passed on two real projects: `del-cli`, a command-line tool, and `clsx`, a library.

## Roadmap

These are ideas, with no dates:

- Test on Windows and Linux.
- Let you set your own banned words.
- Package the style check for CI on your pull requests.
- Offer a critic that is not Claude, as an option.
- Test on supported Node.js versions. CI now runs only Node.js 20, which is past its end of life.

## License

[MIT](LICENSE). Copyright Ethan Lee and Kellen Frodelius-Fujimoto.
