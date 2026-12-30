# Findings: comments

## 1
- severity: Important
- location: skills/pen-wielding/SKILL.md:119
- claim: The heading "Old writing rules (removed in work item 6)" says the rules are removed, but they are all still there and one subsection is titled "Always Enforced".
- evidence: Line 121 reads "Writing Rules (Always Enforced)" under that heading, and the model running the skill cannot know that "work item 6" is a future change (open task T049). It can ignore the rules or follow them, with no way to tell which. Say that they apply for now, and keep the plan reference out of the prompt.

## 2
- severity: Suggestion
- location: skills/pen-wielding/SKILL.md:51
- claim: Steps 5 to 8 contain only "Added in work item 4.", which reads as a history note and not as "not written yet".
- evidence: Lines 49-63 are four step headings ("Compare the exemptions", "Check the draft", "Ask about the commands", "Repeat after a change") whose whole body is that sentence. The skill never defines a work item, and step 9 then relies on `checked` and command results that no step produces. A runtime note such as "Not available yet; skip this step" would be accurate.

## 3
- severity: Suggestion
- location: skills/deep-dive/SKILL.md:40
- claim: The heading "6. Chat History Context" keeps a number from a removed sequence and matches nothing now.
- evidence: The file has no sections 1 to 5. In `references/what-to-extract.md`, which the workflow tells the model to work through, section 6 is "Friction Analysis" and chat history is section 8. Drop the number.
