# Findings: alignment

## 1
- severity: Critical
- location: evals/no-invented-metrics/case.yaml:29
- claim: The new grader explicitly passes unsourced numbers outside five claim categories.
- evidence: T020 requires the judge in quickstart.md:30 to find no unsourced number in the draft. Lines 22–31 limit failures to speed, comparisons, popularity, operating systems and code size, then allow everything else. A draft claiming that linetally supports 500 file types passes those criteria even though the fixture in evals/no-invented-metrics/scaffold.sh supplies no such figure. FR-014 requires a source for every number.

## 2
- severity: Critical
- location: skills/pen-wielding/references/structural-templates.md:79
- claim: The hero template drops the requirement for navigation in the first 600 pixels.
- evidence: The base rule required Identity, Trust, Value and Navigation. The replacement requires only Identity and Value. T045 changes navigation heading names, section order and the contents threshold. Neither those changes nor the optional badges in T046 require removing navigation from the hero. The new rule permits a draft with no navigation above the fold.
