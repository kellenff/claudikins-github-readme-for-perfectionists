---
name: crystal-ball
description: "Phase 2 of GRFP: finds what the project could improve and which of it may be public. Use only when `grfp` or the user calls it by name."
---

Project root: ${CLAUDE_PROJECT_DIR}
Plugin root: ${CLAUDE_PLUGIN_ROOT}

# The Crystal Ball

**Goal:** Identify what the codebase **COULD BE**, not what it IS.

Before the first step, read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/state.md`. It decides how this phase starts, saves, revises, is approved
and hands over. Then read `${CLAUDE_PLUGIN_ROOT}/skills/grfp/references/privacy.md` and follow it throughout. If the read of any guide file is refused,
name that file and stop. Never continue without its rules.

Then do the section "Starting a phase" of `state.md`, alone and before any step below. If that ends in a question or a stop, do nothing
else until the author answers.

## Workflow

1. Read the approved facts in `<project>/.grfp/1-facts.md`.
2. Read `${CLAUDE_PLUGIN_ROOT}/skills/crystal-ball/references/roadmap-patterns.md` for presentation patterns and anti-patterns.
3. Work through the analysis checklist below.
4. Save `<project>/.grfp/2-roadmap.md` as a new draft, with the output template below.
5. Show the items as a numbered list and ask: "Which items may be public?" Say that only public items can appear in the
   README and that the others are kept in `.grfp/private-roadmap.md`. Then stop and wait.
6. When the author has answered, approve with the two ordered writes under "Approval" in `state.md`.

An unclear answer about which items may be public is not approval: ask again. No item is public unless the author says so,
and "none" is a valid answer.

---

## Analysis Checklist

### 1. Complexity Analysis (Priority)

For key algorithms/functions:
- **Time complexity:** Count loops, recursion, data structure ops
- **Space complexity:** Memory usage patterns
- **Best/worst case:** Performance characteristics

Document in plain English: "This search is O(n²) because it compares every item to every other item. Could be O(n log n) with sorting first."

### 2. Performance Opportunities

Look for:
- Unnecessary iterations that could be reduced
- Missing caching for expensive operations
- Synchronous operations that could be parallel
- Memory allocations that could be pooled
- Network calls that could be batched

### 3. Code Quality Issues

Detect:
- Dead code (unused exports, commented blocks)
- Outdated dependencies (check package.json versions)
- Code smells (long functions >50 lines, deep nesting >3 levels)
- TODO/FIXME comments (extract and list)
- Inconsistent patterns (mixed async styles, naming conventions)

### 4. Private security audit

An agent does this, so that no finding enters this conversation. Do not look for security problems yourself.

1. Create `<project>/.grfp/` and its `.gitignore` as "Saving a new draft" in `state.md` says, if they do not exist. Delete any
   `private-findings.new.md` left over in it.
2. Start the agent `claudikins-grfp:security-auditor` with only the absolute project path in its prompt, and wait for it.
3. Read the number of findings with exactly this command:

   ```bash
   sed -n '1s/^findings: \([0-9][0-9]*\)$/\1/p' "<project>/.grfp/private-findings.new.md"
   ```

   The audit succeeded only if this prints a number and the agent's reply is exactly `AUDIT DONE` or `AUDIT PARTIAL`. Then rename
   the file to `private-findings.md`, and tell the author only how many findings there are and where to read them.

   After `AUDIT PARTIAL`, also say that some files could not be checked, and that the end of that file lists them. Do not say which.
   Ask whether to go on, or to run the audit again once those files can be read. Then stop and wait.
4. Otherwise say that the audit failed, give no count, and offer to try again. Do not open the file to find out why. If an
   older `private-findings.md` exists, leave it and say that it is from an earlier run. Then stop and wait.

   If the author does not want to try again, say that no new audit was completed, and ask whether to go on without one.
   Continue only if they agree. Otherwise stop without saving a draft.

### 5. Technical Debt

Find:
- Deprecated APIs still in use
- Inconsistent patterns across codebase
- Missing tests for critical paths
- Documentation gaps (CONTRIBUTING.md, examples/)
- Workarounds marked with comments

### 6. Feature Gaps

Based on project type, identify:
- Common features for this type that are missing
- User-requested features (check GitHub issues if accessible)
- Competitive features (what similar tools have)

## Output template

The body of `2-roadmap.md`, below its frontmatter. Security problems never appear in this file.

```markdown
# Roadmap

## [Title]

- **Category:** [performance | debt | feature | community]
- **Location:** [`file:line`, or "project" if it has no single place]
- **Reason:** [why it matters, in plain English]
- **Impact:** [High | Medium | Low]
- **Public:** [no | yes; always `no` until the author answers]
```

`private-roadmap.md` uses the same item format, without frontmatter.

## Important

- Focus on README-worthy improvements (things users/contributors care about)
- Be specific with file:line references
- Explain WHY something is an opportunity, not just WHAT
- Prioritise by impact (High/Medium/Low)
- Don't overwhelm - top 5-10 items per category max

## After approval

Follow "Starting a phase" in `state.md`. The next command is `/claudikins-grfp:brain-jam`.
