# Critique: specs/001-resumable-readme-workflow/spec.md

- kind: spec
- mode: committee
- rung: paseo
- families: gemini, deepseek
- labels: second-round-incomplete (Gemini reached its quota before answering; see Divergence)
- author: unknown (no commit, trailer or statement in this conversation; the earlier critique of this file recorded claude-opus-5-6)

## Critical

1. **FR-004 against FR-033, User Story 1 scenario 8, Key Entities "Phase 5 record" (resumed draft).**
   - Claim: a saved phase 5 draft must be shown for approval without running the phase again, but approval must not be requested while errors remain. The record also does not hold whether the checker ran.
   - Reasoning: the author quits after a draft with an em dash is saved. On resume, one rule says to show it for approval and the other forbids that. A draft made without the checker resumes with nothing saved to support the required "not checked" statement.
2. **SC-004, FR-042, FR-046 against FR-017, FR-018 (privacy release checks).**
   - Claim: every release check can pass while secret detection, redaction and conversation isolation are broken.
   - Reasoning: the checks only look for the secret in later results. They pass if `crystal-ball` never finds the planted secret, or writes its value into the private findings file. Nothing requires phases 2 and 3 to run in one conversation, so a quit between them hides a failure of FR-017.

## Important

Saved state and approval

1. **FR-004, FR-006, FR-009, edge case "Damaged state" (transitions).**
   - Claim: three transitions are undefined: running a phase directly when its draft exists, when later results become outdated, and whether running a damaged phase outdates approved later ones.
   - Reasoning: a direct run may overwrite a waiting draft. If a repaired phase 2 is not a "re-run", phases 3 to 5 stay approved against old results.
2. **FR-007, FR-008, FR-003 (commit warning).**
   - Claim: the spec does not say where a declined refresh is recorded, which phases a refresh covers, or whether `--status` still shows a declined warning.
   - Reasoning: phases 1 and 2 were saved at different commits and HEAD is at a third. Builders will differ on what is refreshed. FR-008 requires `--status` to list the warning that FR-007 says must not repeat.
3. **FR-011, User Story 1 scenarios 11 and 12 (baseline for README changes).**
   - Claim: "since the draft was written" is unclear when the draft is rewritten after a change request.
   - Reasoning: the author edits `README.md`, then asks for a new intro. If the baseline resets with the second draft, approval replaces the author's edit without asking.
4. **User Story 1, FR-003, FR-023 ("quit at any point").**
   - Claim: the story promises to continue from the same place, but work is saved only when a phase saves its draft.
   - Reasoning: quitting in the middle of the `brain-jam` debate loses the answers and rounds so far. SC-001 quits only at approval points, so it never shows this.

Truth and privacy

5. **FR-017, FR-018, Dependencies (secrets seen outside the audit).**
   - Claim: only the security audit is to be isolated, but `deep-dive` and the other `crystal-ball` passes also read source and config files in the main conversation.
   - Reasoning: a hardcoded key in an entry point reaches the shared conversation in phase 1. FR-017 bans recording it, but nothing says what to do when an ordinary read shows it.
6. **FR-016 (commands that fail).**
   - Claim: the requirement separates run from not run, but not passed from failed.
   - Reasoning: an install command runs, fails and still ships in the README with every requirement met.

Research and style checker

7. **FR-025, User Story 3 scenario 4 (five exemplars).**
   - Claim: "fewer than five of its candidates can be opened" sets no minimum search.
   - Reasoning: a run that looks for three candidates and opens all three may stop at three, although more exist.
8. **FR-030 with FR-028, FR-031, FR-043 (examples inside code).**
   - Claim: code is ignored only for wording, punctuation, paragraph and grade rules.
   - Reasoning: a code block showing an image without alt text, `## Problem` or an exemption marker can raise an error or switch on a real exemption. The plugin's own README is likely to contain such examples.
9. **FR-028, FR-031 ("any inflected form").**
   - Claim: the forms are undefined for "Navigating" and for hyphenated entries, and are not among the details left to planning.
   - Reasoning: one builder flags "navigation", which FR-035 itself uses; another misses "navigate". These are errors, so they block approval.
10. **FR-037 against FR-045 (rubric without badges).**
    - Claim: weights are fixed, but a README without badges must not lose marks. The spec does not say how to score it.
    - Reasoning: full marks and spreading the 10% over the other criteria give different rankings, and the second changes the weights.
11. **FR-041 (checker tests).**
    - Claim: the handoff's "unit tests cover every rule, mask and escape" became "style-checker tests", and the change is not listed.
    - Reasoning: one banned-word test satisfies the requirement, and SC-006 covers only banned words.

Differences from the handoff

12. **Introduction and Assumptions ("every known difference is listed").**
    - Claim: the list is incomplete.
    - Reasoning: a planner who trusts it will miss required state and checks. Not listed:
      - detecting README edits (FR-011) and the remembered decline (FR-007)
      - stopping after a direct run (FR-009)
      - the draft saved before the angle choice (FR-023)
      - listing commands not run in the approval request (FR-016)
      - badges not counting as visuals (FR-029)
      - the planted secret and unmarked roadmap item in release runs (FR-046)
      - the handoff's removal of `brain-jam`'s "ideas NEITHER had alone" test, which the spec omits

## Suggestion

1. **FR-009, FR-013**: say what a direct run of phase 5 shows at the end. There is no next phase.
2. **FR-042**: say that `grfp` must be the first skill called. Read literally, "not a phase" fails when `grfp` correctly starts `deep-dive`.
3. **FR-034, FR-043**: say whether the new README must have a word table. Without one, that half of the check has nothing to compare.
4. **FR-026**: add an evaluation with a page that contains instructions. User Story 3 scenario 5 describes the behavior, but no release check covers it.
5. **FR-014 against constitution Principle I**: say that the principle's "every claim" still applies beyond the four kinds listed.
6. **FR-028, FR-035**: the checker finds only whole headings, so `**The Problem:**` and "The Problem / The Solution" pass although FR-035 bans them.
7. **FR-031**: say how a switched-off region affects badge, visual and grade totals, and what an unmatched "enable" marker does.
8. **FR-008**: say whether `--restart` then starts phase 1, and what it does with no saved state.
9. **FR-017**: say what happens to old private findings when `crystal-ball` runs again and finds nothing.
10. **FR-027**: say which line a whole-file finding reports, such as the badge count or grade.
11. **FR-016**: define when the final summary appears, and whether it can be shown again after a quit.
12. **Release**: the handoff's `v2.0.0` tag is not required anywhere.

## Divergence

Both members wrote full independent critiques. DeepSeek then answered Gemini's points. Gemini reached its quota before answering DeepSeek's, so the members did not converge and the orchestrator settled what was open.

- **Critical 1.** Gemini raised it and DeepSeek agreed. The orchestrator notes that fixing the errors on resume, then showing the draft, may satisfy both rules. The spec should say so.
- **Critical 2.** Gemini raised it and DeepSeek agreed. The orchestrator notes that User Story 2 scenarios 2 and 3 still require the behavior; it is the release checks that miss it.
- **Important 5.** Gemini: Critical. DeepSeek: Important, because FR-017 already bans recording a secret's value. Settled as Important.
- **Important 3 and 6.** Gemini: Suggestion. DeepSeek: Important. Settled as Important, because one loses an author's edit and the other publishes a broken command.
- **Suggestions 2 to 5.** Gemini: Important. DeepSeek rejected 2 and 5 and lowered 3 and 4. Settled as Suggestions. From 5, the points about limitations and about commands in Principle IV were dropped: FR-037 keeps "When NOT to Use This", and removing commands breaks no rule.
- **Raised only by DeepSeek, without Gemini's view:** Important 4, 7 and 11, and Suggestions 1, 11 and 12. DeepSeek rated Suggestion 1 Important; the orchestrator lowered it because it does not affect the design.
