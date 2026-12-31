# Contract: `scripts/grfp-lint.mjs`

Node.js 20 or later, ES module, no dependencies. Exports a pure `lint(text, lexicon)` that returns
`{ findings, summary }`. File, stdin and argument handling stay outside it.

The script first checks its own Node.js version. Below 20, the command line prints "needs Node.js 20 or later" and exits
2, and `--hook` exits 0 with no output, so the hook agrees with `pen-wielding`'s own check.

## Command line

`node grfp-lint.mjs <file> [--json]`

| Exit | Meaning |
| --- | --- |
| 0 | no errors; warnings allowed |
| 1 | at least one error |
| 2 | bad arguments, unreadable file or Node.js below 20, message on stderr |

Text output is one finding per line, `file:line severity rule message`, then a summary with errors, warnings
and grade. `--json` prints `{ "file", "findings", "summary": { "errors", "warnings", "badges", "grade" } }`.
`grade` is rounded to one decimal, or `null` with no prose.

## Hook

Declared in the frontmatter of `skills/pen-wielding/SKILL.md`, never in `hooks/hooks.json`:

```yaml
hooks:
  PostToolUse:
    - matcher: "Write|Edit"
      hooks:
        - type: command
          command: 'command -v node >/dev/null 2>&1 && node "${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs" --hook 2>/dev/null || true'
          timeout: 10
```

Keep the shell form. With `command: node` and `args`, a machine without Node.js shows a "hook failed" notice on every
edit.

Claude Code adds this hook when the skill is called, and does not add it again when a session is resumed in a new process. Step 6
of `pen-wielding` runs the command line every time, so approval never depends on the hook.

`--hook` reads the event JSON from stdin. It always exits 0 and never writes to stderr.

| Case | Output |
| --- | --- |
| file is not `<root>/.grfp/README.draft.md` or `<root>/README.md` | none |
| file is `<root>/README.md`, and `5-record.md` is missing or not `status: draft` | none |
| errors | `{"decision":"block","reason":"<all findings>"}` |
| warnings only | `{"hookSpecificOutput":{"hookEventName":"PostToolUse","additionalContext":"<findings>"}}` |
| no findings, bad JSON, unreadable file, internal failure, Node.js below 20 | none |

`<root>` is `CLAUDE_PROJECT_DIR`, or the event's `cwd` if unset. Compare real paths, so that `/tmp` and
`/private/tmp` match. A nested `README.md` does not match. `<root>/README.md` means the root README under the name it has on
disk, in any letter case, such as `readme.md`. If there are two, `README.md` is the one.

The record is `draft` while `README.md` is being published and `approved` afterwards, so the check covers
that write and then stays silent for the rest of the session. The draft file is always checked.

## Rules

| Rule | Severity | Reported at |
| --- | --- | --- |
| `banned-word` | error | each match |
| `em-dash` | error | each `—`, `&mdash;`, `&#8212;` or `&#x2014;`, with the `x` in either case |
| `empty-alt` | error | each Markdown or HTML image with missing or blank alt text |
| `problem-solution-heading` | error | each heading whose whole text is "Problem", "The Problem", "Solution" or "The Solution", ignoring case, emphasis, end punctuation and struck-through text |
| `unclosed-region` | error | the disable comment |
| `long-paragraph` | warning | first line of a paragraph with more than 4 sentences |
| `badge-count` | warning | the 8th badge |
| `visual-gap` | warning | the 601st word since the last visual or the start; once per gap |
| `reading-grade` | warning | line 1, when the unrounded grade is above 12; the message shows two decimals |

Headings may be ATX, setext or HTML. A banned word matches with `(?<![A-Za-z])` before and `(?![A-Za-z])`
after, not `\b`, so `_Delve` matches.

## Processing order

Masking replaces characters with spaces and keeps newlines, so positions never move. Each step records the position and
kind of what it finds before masking it, so later steps can still use it.

1. **Code and comments**, in one scan from the start of the file. Whichever opens first wins, and nothing inside it can
   open the other. Record, then mask, each one:
   - Code: fenced blocks (backticks or tildes, unclosed ones run to the end), indented blocks, `<pre>`, `<code>` and inline
     code. As on GitHub, an indented block starts wherever no paragraph is open, also in a list item, where it needs four
     columns more than the item's text.
   - HTML comments, up to `-->`. An unclosed one that starts a line runs to the end. In a sentence, a comment must close in its
     paragraph, or it is text.

   A block or comment that starts inside a list item or quote ends with it at the latest.
2. **Exemptions**: read them from the recorded comments, so examples inside code do nothing.
3. **Disabled regions**: hidden from every rule and count. An unmatched enable or a second disable is ignored.
   An unclosed disable is reported and hides nothing. An unclosed fence inside a region also covers the enable comment, as
   it does on GitHub, so the region is reported as unclosed.
4. **Hidden code**: drop any code block recorded inside a disabled region.
5. **Structure**: collect images, badges, headings, tables and `<svg>` elements, and join them with the remaining code
   blocks from step 1. `empty-alt`, `badge-count`, `visual-gap` and `problem-solution-heading` use these. Then mask
   `<svg>`, `<style>` and `<script>` elements with everything inside them. One without an end tag is only a tag, and hides
   nothing after it. An unclosed table ends at its last row or cell. Tags are read as a browser reads them, so a missing
   space between attributes does not matter. A Markdown image inside an HTML block is text, as on GitHub.
6. **Prose**: also hide images with their alt text, link targets, reference definitions, autolinks, bare URLs of any scheme, email
   and `git@host:path` addresses, emoji shortcodes, HTML tags, and `~`, `~~`, `<del>` and `<s>` text. Link text stays.
   `banned-word`, `em-dash`, `long-paragraph`, `reading-grade` and word counts use this text.
7. **Word count for `visual-gap`**: also leave out all table text, because a table is itself a visual. The count
   restarts after the table's last row. `banned-word` and `em-dash` still check table text.

## Exemptions

- `<!-- grfp-allow: landscape -->`: allows an entry and all its forms in the whole file. Any form may be named;
  separate several with commas. Unknown names do nothing.
- `<!-- grfp-lint-disable -->` and `<!-- grfp-lint-enable -->`: a region.

## Definitions

- **Word**: letters or digits, joined by inner apostrophes, hyphens, periods or underscores.
- **Paragraph**: consecutive prose lines. Headings, table rows and rules are not paragraphs. Each list item is
  its own. Blockquote and list markers (`-`, `*`, `+`, `1.`, `1)`) are ignored, so the period in `1.` ends no sentence.
- **Sentence end**: `.`, `!` or `?`, then optional closing quotes, brackets or emphasis, then the paragraph's
  end or whitespace not followed by a lower-case letter. No end after `e.g.`, `i.e.`, `etc.`, `vs.`, `cf.`,
  `approx.`, `no.`, `Mr.`, `Mrs.`, `Ms.`, `Dr.` or `St.`, unless the paragraph ends there. Remaining text
  counts as one sentence. A period after whitespace is a separator, not an end. A backslash at the end of a line is a line
  break, not text.
- **Syllables**: groups of `aeiouy`, minus a silent final `e` (not `le`), `es` or `ed` where silent; at least 1.
  A token without letters has 1.
- **Grade**: `0.39 * words / sentences + 11.8 * syllables / words - 15.59`, over paragraphs and list items.
- **Badge**: an `http(s)` image on `img.shields.io`, `badgen.net`, `badge.fury.io`, `codecov.io`,
  `coveralls.io`, `travis-ci.org`, `travis-ci.com`, `circleci.com`, `ci.appveyor.com`, `snyk.io`,
  `sonarcloud.io`, `badge.buildkite.com`, `goreportcard.com`, `readthedocs.org`, `nodei.co`, `packagephobia.com`,
  `poser.pugx.org`, or a subdomain of one; or any `http(s)` image whose URL path, without query string or
  fragment, has a segment `badge` or `badges` or ends in `badge.svg` or `badge.png`. Reference-style images are resolved first.
- **Visual**: a code block, a table (Markdown or HTML), `<svg>`, or an image that is not a badge. Inline code is
  not a visual. Mermaid counts as a code block.

## Lexicon

`skills/pen-wielding/references/lexicon.json`, found relative to the script. Tests fail unless the word tables
in `style-guide.md` and the plugin's `README.md` both exist and list the same 15 words. A word table is the
first one whose first header is "Word" or "Banned Word".

## Required tests

- Every rule: one failing and one passing case, with line numbers; every threshold at and just over its limit,
  including a grade between 12.00 and 12.05.
- Every masked construct, for wording rules and for the structural rules that must still see it.
- "game changer" and "cutting edge" with a space, and split over two lines, are reported on the first line; split by a blank
  line they are not.
- `1. Install it. Run it. Check it. Done.` has 4 sentences: no `long-paragraph`, and the same grade as without `1.`.
- `&#X2014;` is an em dash, and a `badge.buildkite.com` image is a badge.
- Every form of every banned word; "navigation" is not reported.
- Both exemptions, unclosed and unmatched regions, and exemption text inside code.
- HTML badges are counted, a code block counts as a visual, a banner is not a badge.
- A README whose only visual is a code block has no `visual-gap` when each side has 600 words or fewer. A 650-word
  table followed by a short paragraph has none either, and a banned word inside that table is still reported.
- The hook command exactly as declared, run through `sh` with no `node` on `PATH`: exit 0 and no output.
- Every hook case above, run as a process, including a symlinked root, a nested `README.md`, and
  each status of `5-record.md`.
- Images, badges, headings and code blocks inside HTML comments have no effect. Text inside `<svg>`, `<style>` and
  `<script>` is not prose, and an `<svg>` counts as a visual.
- After a comment that contains an unclosed fence or a single backtick, a banned word is still reported. A comment opener
  inside code hides nothing. An unclosed fence inside a disabled region gives `unclosed-region`.
- `badge.svg?branch=main` is a badge.
- The version check, given a version of 18: no hook output, and exit 2 on the command line.
- Exit codes 0, 1 and 2, and equal output for two runs.
- `scripts/fixtures/upstream-readme.md` (the README at `1787804`): 20 `banned-word` errors on 18 lines.
- Added in work item 8, with the new README: the plugin's own README has no errors. The current one has 20.
