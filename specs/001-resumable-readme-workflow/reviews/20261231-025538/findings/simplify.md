# Findings: simplify

## 1
- severity: Suggestion
- location: skills/think-tank/SKILL.md:60
- claim: "Step 2.5: Validation Methodology" can be cut to the rules that have an effect; most of it is process nothing uses, and its command testing has nowhere to record results.
- evidence: Its "Parameter block", "Context template", "Source comparison" and "Evidence notes" outputs are not defined, saved or read anywhere; the 4-blueprint.md template has no section for them. "Run The Code" (line 78) runs commands in phase 4, while results are recorded only by pen-wielding step 7 in 5-record.md, so phase 5 would ask to run them again.

## 2
- severity: Suggestion
- location: skills/think-tank/references/scoring-rubric.md:172
- claim: The "Scoring Sheet Template" is a second output format beside the Exemplars block in think-tank's blueprint template; remove it.
- evidence: think-tank/SKILL.md saves only URL, date, seven scores, total, word check and one pattern. The sheet also asks for Flesch-Kincaid grade, Time to Joy, visual density, badge count, borrow and anti-pattern lists and relevance, and no step says to fill it in.

## 3
- severity: Suggestion
- location: skills/think-tank/references/scoring-rubric.md:146
- claim: The Badge Quality table has overlapping rows "10 | No badges" and "9-10 | Badges within the limit..."; merge them into one scale.
- evidence: A README with good badges and one with none can both score 10, and the first two rows give no rule for choosing between 9 and 10.

## 4
- severity: Suggestion
- location: skills/pen-wielding/references/anti-patterns.md:44
- claim: The alt-text rule is restated in several guides, although pen-wielding says each writing rule is stated in one guide only; keep it once and link to it.
- evidence: It appears in anti-patterns.md:44 ("Missing Alt Text") and its checklist, structural-templates.md:572 ("Image Alt Text") and visual-engineering.md:122 ("Accessibility", plus the screenshot requirements). SKILL.md:157 says "each rule is stated in one guide only", and anti-patterns.md's header says visuals are owned by visual-engineering.md. The "show real output" rule is likewise repeated in anti-patterns.md:18, structural-templates.md and SKILL.md's evidence rule.

## 5
- severity: Suggestion
- location: scripts/grfp-lint.mjs:55
- claim: The `linesOf` generator is used only to collect line start offsets; replace it with a short loop or `matchAll(/\n/g)`.
- evidence: Its only use is `[...linesOf(text)].map((l) => l.start)` in `lint`; the `end` and `text` fields it builds, including the `\r` strip, are never read. `readLine` and `parseBlocks`' `lineEnd` find line ends on their own.

## 6
- severity: Suggestion
- location: scripts/grfp-lint.mjs:299
- claim: A local `const within` shadows the module helper `within(ranges, position)`; rename it, for example to `searchEnd`.
- evidence: Inside `parseBlocks`, `const within = name !== 'code' && leading ? containerEnd(line) : text.length;` is a number, while `within` elsewhere in the file is a function.

## 7
- severity: Suggestion
- location: evals/no-invented-metrics/scaffold.sh:8
- claim: Two fixtures carry near-copies of the same linetally project (package.json and bin/linetally.js); share one.
- evidence: evals/triggers-on-readme/scaffold.sh:7 has an identical package.json and a slightly different linetally.js (no node_modules skip, no sort, no "(none)" type). The other three scaffolds already reuse a fixture with `source`.
