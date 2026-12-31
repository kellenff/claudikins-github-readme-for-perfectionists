---
name: think-tank
description: "Phase 4 of GRFP: studies comparable READMEs and plans the sections. Use only when `grfp` or the user calls it by name."
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# The Think-Tank

**Goal:** Extract working patterns from comparable READMEs, and turn them into a section plan for this project.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. Then read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` and follow it throughout. If the read of any guide file is refused,
name that file and stop. Never continue without its rules.

Then do the section "Starting a phase" of `state.md`, alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

## Step 1: Load the results and standards

Read the approved `1-facts.md` and `3-angle.md` in `<project>/.grfp/`, then:

1. `${CLAUDE_PLUGIN_ROOT}/skills/think-tank/references/scoring-rubric.md` (how to grade quality)
2. `${CLAUDE_PLUGIN_ROOT}/skills/think-tank/references/badge-ecosystem.md` (which badges signal what)

## Step 2: Find and open comparable READMEs

Match on these criteria, taken from the facts:

| Criterion  | How to Match                                           |
| ---------- | ------------------------------------------------------ |
| Category   | Same project type (CLI, library, framework, API, etc.) |
| Tech Stack | Same or similar languages/frameworks                   |
| Ecosystem  | Same package manager (npm, PyPI, Cargo)                |
| Complexity | Similar scope (simple util vs enterprise tool)         |
| Maturity   | Established projects with proven documentation         |

Search with WebSearch, for example:

```
best [project-type] [tech-stack] github
awesome [technology] list
[similar-tool] alternatives github
```

Open each candidate's README with WebFetch, and ask for its structure, badges, visuals, commands and wording, and which words from
the word check in `scoring-rubric.md` its description and introduction use. For a GitHub
repository, `https://raw.githubusercontent.com/<owner>/<repo>/HEAD/README.md` gives the README itself. Load either tool with
`ToolSearch` (`select:WebSearch,WebFetch`) if it is not listed. If this session offers page reading only through an agent, use that
agent, and count a README as opened only if it reports that it read the page.

- **Score only a README that you opened.** Never score one from a search result or from memory.
- For each one, record its URL and the date you read it.
- Go on until **five are scored**. Fewer is allowed only when at least ten candidates were tried, or searches stop giving
  new ones. Then say how many were scored and why.
- If none can be opened, say so, and plan from the project type and the standards from Step 1.

---

## Step 2.5: Validation Methodology

Before accepting research findings, validate them.

### Pre-Writing Research Phases

| Phase                          | Activities                           | Output            |
| ------------------------------ | ------------------------------------ | ----------------- |
| **Define Scope**               | Establish parameters before research | Parameter block   |
| **Gather Context**             | Structured information capture       | Context template  |
| **Multi-Source Triangulation** | Check multiple sources               | Source comparison |
| **Validation**                 | Test claims, run examples            | Evidence notes    |

### Validation Patterns

1. **SMART Check:** Is the claim Specific, Measurable, Achievable, Relevant, Time-bound?
2. **Fact Comparison:** Compare this project with another only on facts that both have a source for
3. **Evidence Requirement:** Every claim needs supporting evidence
4. **Run The Code:** Test installation instructions and examples, only with the author's permission

### Insight-to-Action Linking

Every research finding should connect to a README section:

| Research Finding                | Section It Informs             |
| ------------------------------- | ------------------------------ |
| Target audience characteristics | "Who This Is For" section      |
| Common user problems            | "Features" framing             |
| Competitor gaps                 | "Why This Project" positioning |
| User language patterns          | Terminology choices            |
| Installation friction points    | Quick Start optimisation       |

---

## Step 3: Score Each README

Follow `scoring-rubric.md` from Step 1: rate each README 1-10 on its seven dimensions, apply its weights and its word check, and
read the total with its "Score Interpretation". Its section "What Was Not Checked" covers data that could not be read. Never fill
in a score or a pass that was not checked.

---

## Step 4: Pattern Extraction

For each high-scoring exemplar, extract:

**Hero Section:**

- Banner/logo style
- Tagline approach
- Badge selection and arrangement

**Structure:**

- Section order and naming conventions
- Use of collapsible sections

**Visuals:**

- GIF usage (terminal recordings, UI demos)
- Diagram types (architecture, flow)
- Screenshot placement

**Writing Style:**

- Tone (minimal, conversational, opinionated, reference)
- How examples are explained
- Explanation depth

---

## Step 5: Badge Recommendations

Follow `badge-ecosystem.md` from Step 1. Recommend a badge only if a fact in `1-facts.md` shows that what it says is true.

---

## Step 6: Section Recommendations

Use the list for this project type in
`${CLAUDE_PLUGIN_ROOT}/skills/pen-wielding/references/structural-templates.md`, under "Section Ordering by Project Type", which also
has the rules for heading names, a table of contents and what to leave out:

| Section         | When to Include                            |
| --------------- | ------------------------------------------ |
| Quick Start     | If a short first run is possible           |
| Installation    | If there is something to install           |
| Usage/Examples  | If there is something to run or call       |
| API Reference   | Libraries and frameworks                   |
| Configuration   | If configurable                            |
| Architecture    | Complex projects with multiple components  |
| Contributing    | Open source projects seeking contributions |
| FAQ             | If common questions exist                  |
| Troubleshooting | If known gotchas exist                     |

---

## Step 7: Save and ask

Save `<project>/.grfp/4-blueprint.md` as a new draft, with the output template below. Then show the section plan, the badges,
the visual plan and the scores, and ask: "Is this section plan right?" Then stop and wait.

## Output template

The body of `4-blueprint.md`, below its frontmatter.

```markdown
# Blueprint

## Section Plan

1. [section]: [what it says, and which facts it uses]

## Badges

- [badge]: [the true statement it makes, and its source]

## Visual Plan

- [visual]: [what it shows, and in which section]

## Exemplars

**Scored:** [N] of [N] tried. [If fewer than five: why]

### [Repo Name]

- **URL:** [the address that was opened]
- **Read:** [YYYY-MM-DD]
- **Scores:** [value proposition, time to joy, visual quality, structure, SEO signals, badge quality, maintenance signals; each a number or `not checked`]
- **Total:** [weighted total]/10, from [N] of 7 dimensions (word check: [passed, points deducted, or not checked])
- **Pattern to use:** [in your own words]

## Anti-Patterns to Avoid

- [thing]: [where it was seen, and why it does not work]
```

If no badge qualifies, write "None" under Badges.

## After approval

Follow "Starting a phase" in `state.md`. The next command is `/claudikins-grfp:pen-wielding`.
