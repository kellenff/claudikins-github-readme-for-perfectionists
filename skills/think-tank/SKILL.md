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

Then do its section "Starting a phase", alone and before any step below. If that ends in a question or a stop, do nothing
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

Open each candidate's README with WebFetch, and ask for its structure, badges, visuals, commands and wording. For a GitHub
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

Rate each README 1-10 on these dimensions:

| Dimension           | Weight | What to Look For                                      |
| ------------------- | ------ | ----------------------------------------------------- |
| Value Proposition   | 20%    | Problem and solution crystal clear in first paragraph |
| Time to Joy (TTJ)   | 20%    | Commands to first working result (target: 2-3)        |
| Visual Quality      | 15%    | GIFs, diagrams, code blocks, dark mode support        |
| Structure           | 15%    | Logical flow, scannable, TOC if >200 lines            |
| SEO Signals         | 10%    | Keywords in title, semantic headers, topics tagged    |
| Badge Quality       | 10%    | Informative badges, 5-7 max, consistent style         |
| Maintenance Signals | 10%    | Recent commits, active issues, working links          |

### Quantitative Targets

| Metric                   | Good            | Red Flag                  |
| ------------------------ | --------------- | ------------------------- |
| Flesch-Kincaid Grade     | 8-10            | >12 (too complex)         |
| TTJ (commands to result) | 2-3             | >5                        |
| Visual Density           | 1 per 300 words | >600 words without visual |
| Badge Count              | 5-7             | >10 or 0                  |

### The "Slop" Penalty

**CRITICAL:** Scan the text for the "Delve Index" (Delve, Seamless, Tapestry, Unleash, Landscape).

- **Action:** If _any_ appear in the Description/Intro, **DEDUCT 2 POINTS**.
- _Rationale:_ We do not want to mimic popular-but-lazy documentation.

### Score Interpretation

| Score | Assessment                           |
| ----- | ------------------------------------ |
| 9-10  | Exemplary - study closely            |
| 7-8   | High quality - good patterns         |
| 5-6   | Average - selective borrowing        |
| 3-4   | Below average - learn what not to do |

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
- Table of Contents style

**Visuals:**

- GIF usage (terminal recordings, UI demos)
- Diagram types (architecture, flow)
- Screenshot placement

**Writing Style:**

- Tone (minimal, conversational, opinionated, reference)
- Code example density
- Explanation depth

---

## Step 5: Badge Recommendations

### Badge Categories by Signal

| Category      | Signal                           | When to Use                           |
| ------------- | -------------------------------- | ------------------------------------- |
| Build Status  | "Code compiles and tests pass"   | Always                                |
| Code Coverage | "Maintainers care about testing" | If coverage >60%                      |
| Version       | "This is a releasable product"   | If published to registry              |
| Social Proof  | "Crowd has vetted this"          | Only if numbers impress (5000+ stars) |
| License       | "Legal to use in my project"     | Always                                |
| Activity      | "Project is alive"               | Only if actively maintained           |

### Badge Styles

Pick ONE style across all badges:

- `flat` - Modern, clean (most projects)
- `flat-square` - Sharp edges (technical projects)
- `for-the-badge` - Large, bold (hero sections only)

### Recommended Badge Sets

**Minimal (3-4):** Build Status, Version, License

**Standard (5-6):** Build Status, Coverage, Version, Downloads, License

**Comprehensive (7 max):** Build Status, Coverage, Quality, Version, Downloads, License, Last Commit

### Badge Anti-Patterns

- **Overload:** 15+ badges creating visual chaos
- **Inconsistent styling:** Mix of flat, plastic, for-the-badge
- **Vanity badges:** "Made with JavaScript" adds no value
- **Stale badges:** Coverage showing 0% from broken CI
- **Meaningless numbers:** Badging 3 stars, 12 downloads

---

## Step 6: Section Recommendations

| Section         | When to Include                            |
| --------------- | ------------------------------------------ |
| Quick Start     | Always - first thing after hero            |
| Installation    | Always - multiple methods if applicable    |
| Usage/Examples  | Always - show, don't just tell             |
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
- **Scores:** [value proposition, time to joy, visual quality, structure, SEO signals, badge quality, maintenance signals]
- **Total:** [weighted total]/10 (word check: [passed, or points deducted])
- **Pattern to use:** [in your own words]

## Anti-Patterns to Avoid

- [thing]: [where it was seen, and why it does not work]
```

"None" is a valid badge list.

## After approval

Follow "Starting a phase" in `state.md`. The next command is `/claudikins-grfp:pen-wielding`.
