# README Anti-Patterns

Patterns to avoid and their fixes. Other guides own these rules:

- Paragraph length, wording, spelling: [style-guide.md](style-guide.md)
- Heading names, section order, table of contents: [structural-templates.md](structural-templates.md)
- Visuals: [visual-engineering.md](visual-engineering.md)
- Badges: [badge-ecosystem.md](../../think-tank/references/badge-ecosystem.md)

## Content Anti-Patterns

### Missing Prerequisites

**Problem:** "Install Node.js" without version
**Fix:** Explicit versions, Docker option for complex setups
**Example:** "Node.js 18+ (LTS recommended)"

### No Output Shown

**Problem:** Code examples without expected results
**Fix:** Show real output where the command was run
**Format:**

````
Input:
```bash
my-command --flag
```

Output:
```
Expected output here
```
````

## Formatting Anti-Patterns

### Broken/Stale Links

**Problem:** Links to moved/deleted resources
**Fix:** Verify all links, use relative paths where possible
**Tool:** lychee for automated link checking

### Missing Alt Text

**Problem:** Images without descriptions
**Fix:** Describe every image for accessibility
**Bad:** `![](screenshot.png)`
**Good:** `![Login form with email and password fields](screenshot.png)`

## Structure Anti-Patterns

### Buried Quick Start

**Problem:** Installation/usage below the fold
**Fix:** Put a working example as early as the order in [structural-templates.md](structural-templates.md) allows

### Premature Documentation

**Problem:** Documenting every option before basics
**Fix:** Progressive disclosure

### Copy-Paste Friction

**Problem:** Commands that need modification before running
**Fix:** Provide working defaults, note what to change
**Example:**

```bash
# Replace YOUR_API_KEY with your actual key
export API_KEY=YOUR_API_KEY
```

## SEO Anti-Patterns

### H1 is Just Project Name

**Problem:** `# MyProject` tells Google nothing
**Fix:** Include core function
**Example:** `# MyProject - Streaming JSON Parser for Node.js`

### No Meta Description

**Problem:** First paragraph is internal jargon
**Fix:** First paragraph = elevator pitch for search snippets

### Click Here Links

**Problem:** "Click here for documentation"
**Fix:** Descriptive link text
**Example:** "See the [API documentation](./docs/api.md) for details"

## Writing Anti-Patterns

| Don't                         | Why                     | Do Instead                              |
| ----------------------------- | ----------------------- | --------------------------------------- |
| Passive voice                 | Distances reader        | Direct address with "you"               |
| Hedging language              | Undermines confidence   | State with appropriate confidence level |
| Corporate-speak               | Feels inhuman           | Conversational but professional         |
| Features without benefits     | No motivation           | Feature + why it matters                |
| Requirements without examples | Hard to understand      | Show, don't just tell                   |
| Overclaiming                  | Destroys trust          | Be honest, flag limitations             |
| Overuse of emoji              | Looks unprofessional    | Sparingly, with consistent meaning      |
| Missing contact/support       | Users get stuck         | Include the support path, if there is one |
| No worked example             | Abstract stays abstract | At least one complete example           |
| Buried important info         | Readers miss it         | Lead with the lede                      |
| Single methodology bias       | Incomplete picture      | Multiple approaches where applicable    |

## Research Anti-Patterns

| Don't                | Why                       | Do Instead                       |
| -------------------- | ------------------------- | -------------------------------- |
| Assuming user needs  | Often wrong               | Validate with research           |
| Skipping testing     | Instructions may not work | Run the code, with the author's permission |
| Generic descriptions | Don't resonate            | Specific, concrete examples      |
| Ignoring failures    | Misses learning           | Analyse both success and failure |

## Quality Checklist

Before finalising, also check the draft against the guides linked at the top:

- [ ] Code examples that were run show their real output
- [ ] All images have alt text
- [ ] All links verified working
- [ ] Prerequisites have versions
- [ ] No passive voice in intro
- [ ] Benefits stated for each feature
- [ ] At least one worked example
- [ ] Support or contact information included, if the project has any
