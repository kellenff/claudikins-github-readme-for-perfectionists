# Findings: comments

## 1
- severity: Suggestion
- location: scripts/grfp-lint.mjs:306
- claim: The comment says a `<script>`/`<style>` mentioned in a sentence is only a tag, but one closed in the same paragraph is hidden with its content.
- evidence: Line 305 pushes to `raw` when `closed && (leading || closed <= limitOf(...))`; `We <style>robust</style> ok.` gives no findings. Say "or, mid-sentence, not closed in its paragraph".

## 2
- severity: Suggestion
- location: scripts/grfp-lint.mjs:18
- claim: "No blank lines, and no `|`" holds only outside quoted attribute values.
- evidence: `TAG_BODY` on line 19 has `"[^"]*"` and `'[^']*'` branches that accept both; `<a x="\n\nrobust |">` is read as one tag and gives no findings.

## 3
- severity: Suggestion
- location: scripts/grfp-lint.mjs:153
- claim: The comment on lazy continuation names only comments and `<pre>`, but `<script>` and `<style>` also stop it.
- evidence: The `lazy` regex on line 154 is `<(?:!--|(?:pre|script|style)(?![A-Za-z0-9-]))`.

## 4
- severity: Suggestion
- location: CHANGELOG.md:15
- claim: The upgrade note cites version 3.1.0, which no changelog entry explains, so a reader sees 2.0.0 follow 1.1.1.
- evidence: The entries are 2.0.0, 1.1.1, 1.1.0 and 1.0.0; spec.md:282 says the fork's 3.1.0 work was overwritten and none of it is reused. One sentence saying so would close the gap.

## Earlier findings
- K8: resolved - the heading at skills/pen-wielding/SKILL.md:155 is now "## Writing rules", and no "removed in work item" text remains in `skills/`.
