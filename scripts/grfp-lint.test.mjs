import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { lint, run } from './grfp-lint.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = join(ROOT, 'scripts/grfp-lint.mjs');
const UPSTREAM = join(ROOT, 'scripts/fixtures/upstream-readme.md');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const lexicon = JSON.parse(read('skills/pen-wielding/references/lexicon.json'));

/** Findings as "line rule", for one rule, or for all but the grade, which a few long words can exceed. */
const found = (text, rule) =>
  lint(text, lexicon)
    .findings.filter((f) => (rule ? f.rule === rule : f.rule !== 'reading-grade'))
    .map((f) => `${f.line} ${f.rule}`);
const expectFindings = (text, ...expected) => assert.deepEqual(found(text), expected, JSON.stringify(text.slice(0, 200)));
const summary = (text) => lint(text, lexicon).summary;
/** `n` words, ten to a paragraph, so word 601 is on line 121. */
const words = (n) => Array.from({ length: n }, (_, i) => (i % 10 === 9 ? 'cat\n\n' : 'cat ')).join('');
const badge = '![build](https://img.shields.io/x)';
const FENCE = '```\ncode\n```';

describe('rules', () => {
  const cases = [
    ['banned-word', 'Fine.\n\nWe delve here.', '3 banned-word'],
    ['banned-word, each match', 'Delve and\nDELVE, delving.', '1 banned-word', '2 banned-word', '2 banned-word'],
    ['banned-word after an underscore', '_Delve Index_', '1 banned-word'],
    ['banned-word in a heading, table and link text', '# Robust\n\n| robust |\n| --- |\n| robust |\n\n[robust](x)', '1 banned-word', '3 banned-word', '5 banned-word', '7 banned-word'],
    ['banned-word inside a longer word', 'A foosterfoster and delvex.'],
    ['em-dash', 'a — b\n\nc &mdash; d &#8212; e &#x2014; f &#X2014; g', '1 em-dash', '3 em-dash', '3 em-dash', '3 em-dash', '3 em-dash'],
    ['other dashes', 'a - b – c -- d'],
    ['empty-alt, Markdown', 'x\n![](a.png) ![ ](b.png)', '2 empty-alt', '2 empty-alt'],
    ['empty-alt, reference', '![][logo]\n\n[logo]: a.png', '1 empty-alt'],
    ['empty-alt, HTML', '<img src="a.png">\n<img src="a.png" alt="">\n<img alt=" "\n src="a.png">\n<img data-alt="x" src=a.png>', '1 empty-alt', '2 empty-alt', '3 empty-alt', '5 empty-alt'],
    ['alt text present', '![Logo](a.png) ![`cli`](b.png) <img alt="Logo" src="a.png"> <img alt=Logo src=a.png> <img ALT=\'Logo\'>'],
    ['problem-solution-heading', '# Problem\n\n## The Problem\n\n### **Solution**:\n\n#### the solution! ####', '1 problem-solution-heading', '3 problem-solution-heading', '5 problem-solution-heading', '7 problem-solution-heading'],
    ['problem-solution-heading, setext, HTML, link and quote', 'Problem\n---\n\nThe Solution\n===\n\n<h2 align="center">\n  <b>Problem</b>\n</h2>\n\n## [Solution](#x)\n\n> ## Problem', '1 problem-solution-heading', '4 problem-solution-heading', '7 problem-solution-heading', '11 problem-solution-heading', '13 problem-solution-heading'],
    ['problem-solution-heading, HTML attributes', '<h2 title="a > b">Problem</h2>\n\n<h2\n  id="x">Solution</h2 >\n\n<a title="<h2>Problem</h2>">X</a>', '1 problem-solution-heading', '3 problem-solution-heading'],
    ['problem-solution-heading beside struck-through text', '## Problem ~~extra~~\n\n<h2>Problem <del>extra</del></h2>\n\n## ~~The~~ Solution ~x~\n\n## ~~Problem~~\n\n## Problem ~~a~~ solved', '1 problem-solution-heading', '3 problem-solution-heading', '5 problem-solution-heading'],
    ['an unclosed <del> ends with its block', 'Old <del>text\n\n## Solution\n\n<h2><del>Old</h2>\n\n## Problem\n\n| <del>a |\n| --- |\n| b |\n\n## Solution', '3 problem-solution-heading', '7 problem-solution-heading', '13 problem-solution-heading'],
    ['a <del> after an unclosed one', 'Old <del>text\n\nWe <del>delve</del> in\n\n## Solution\n\nMore <del>delve\n\n## Problem</del>', '5 problem-solution-heading', '9 problem-solution-heading'],
    ['an unclosed <s> goes on to the end', '## Problem\n\nOld <s>text\n\n## Solution', '1 problem-solution-heading'],
    ['an unclosed <del> or <s> ends with its table cell', '| <del>a \\| delve | delve |\n| --- | --- |\n| <s>a | b |\n| delve | b |\n\n## Problem', '1 banned-word', '4 banned-word', '6 problem-solution-heading'],
    ['strikethrough ends with its block', '## Problem ~~extra\n## Details~~\n\n## Goal ~~a\n## Next ~~delve~~\n\n- one ~~x\n- delve y~~', '8 banned-word'],
    ['headings that say more', '# Problem Details\n\n## Problems\n\n## Solving the Problem\n\nProblem. Solution.\n\n**Problem**'],
    ['unclosed-region', 'a\n\n<!-- grfp-lint-disable -->\n\nWe delve.', '3 unclosed-region', '5 banned-word'],
  ];
  for (const [name, text, ...expected] of cases) test(name, () => expectFindings(text, ...expected));

  test('findings have a line, rule, severity and message, sorted by line, rule and position', () => {
    const { findings, summary: s } = lint('Robust — delve.\n\nA. B. C. D. E.', lexicon);
    assert.deepEqual(findings.map((f) => [f.line, f.rule, f.severity]), [
      [1, 'banned-word', 'error'], [1, 'banned-word', 'error'], [1, 'em-dash', 'error'], [3, 'long-paragraph', 'warning'],
    ]);
    assert.match(findings[0].message, /Robust.*Fault-tolerant/);
    assert.match(findings[1].message, /delve/);
    assert.ok(findings.every((f) => Object.keys(f).sort().join() === 'line,message,rule,severity'));
    assert.deepEqual([s.errors, s.warnings], [3, 1]);
  });

  test('CRLF files give the same findings', () => {
    const text = '# Problem\n\nWe delve into a game\nchanger.\n\n```\ndelve\n```\n\n| a |\n| - |\n| b |\n\nA. B. C. D. E.';
    assert.deepEqual(lint(text.replaceAll('\n', '\r\n'), lexicon), lint(text, lexicon));
    assert.equal(found(text).length, 4);
  });
});

describe('long-paragraph', () => {
  const long = (text, ...lines) => assert.deepEqual(found(text, 'long-paragraph'), lines.map((l) => `${l} long-paragraph`), text);
  test('limit is 4 sentences', () => {
    long('One is. Two is. Three is. Four is.');
    long('x\n\nOne is. Two is.\nThree is. Four is. Five is.', 3);
    long('One is. Two is. Three is. Four is. And the rest', 1);
  });
  test('each list item, quote, HTML block and rule starts its own paragraph', () => {
    for (const sep of ['\n- ', '\n* ', '\n1. ', '\n2) ', '\n\n', '\n---x\n\n', '\n> ', '\n<hr>\n', '\n***\n', '\n# H\n', '\n<!-- note -->\n', '\n```\nx\n```\n'])
      long(`- One is. Two is. Three is.${sep}Four is. Five is. Six is.`);
  });
  test('a list number ends no sentence', () => {
    long('1. Install it. Run it. Check it. Done.');
    assert.equal(summary('1. Install it. Run it. Check it. Done.').grade, summary('Install it. Run it. Check it. Done.').grade);
  });
  test('a number at the start of a wrapped line is no list item', () => long('One is. Two is. It began in\n2024. Three is. Four is.', 1));
  test('list items and quotes are checked too', () => {
    long('- a\n- One is. Two is.\n  Three is. Four is. Five is.', 2);
    long('> One is. Two is.\n> Three is. Four is. Five is.', 1);
  });
  test('text in HTML tables, HTML headings and Markdown tables is no paragraph', () => {
    const five = 'One is. Two is.\nThree is. Four is. Five is.';
    long(`<table>\n<tr><td>\n${five}\n</td></tr>\n</table>`);
    long(`<h2>\n${five}\n</h2>`);
    long(`| ${five.replace('\n', ' ')} |\n| --- |\n| ${five.replace('\n', ' ')} |`);
  });
  test('sentence ends', () => {
    const four = 'One is. Two is. Three is. ';
    long(`${four}Use tools, e.g. Make, i.e. GNU Make, vs. Ninja, cf. Dr. Who, approx. No. 5, St. Ives, Mr. X, Mrs. Y and Ms. Z.`);
    long(`${four}Version 1.4 of Node.js works... mostly.`);
    long(`${four}Is it "done?" Yes.`, 1);
    long(`${four}It is (done.) Yes.`, 1);
    long(`${four}It is **done.** Yes.`, 1);
    long(`${four}It is <b>done.</b> Yes.`, 1);
    long(`${four}Pick some, etc.`);
    long(`${four}Use Make, etc. GNU Make works.`);
    long(`${four}... Four is.`);
    long(`${four}Run it. \`make\` builds it.`, 1);
    long(`${four}See https://example.com/a.b. Then go.`, 1);
    long(`${four}Really?! Yes!`, 1);
  });
});

describe('reading-grade', () => {
  test('uses the published formula', () => {
    // 6 words, 1 sentence, 6 syllables
    assert.equal(summary('The cat sat on the mat.').grade, Number((0.39 * 6 + 11.8 - 15.59).toFixed(1)));
    // syllables: ta-ble 2, makes 1, box-es 2, walked 1, want-ed 2, free 1, 42 1
    assert.equal(summary('Table makes boxes walked wanted free 42.').grade, Number((0.39 * 7 + (11.8 * 10) / 7 - 15.59).toFixed(1)));
  });
  test('counts sentences over all paragraphs and list items', () => {
    for (const text of ['The cat sat. The dog ran.', 'The cat sat.\n\nThe dog ran.', '- The cat sat\n- The dog ran']) assert.equal(summary(text).grade, -2.6, text);
  });
  test('syllables', () => {
    const syllables = {
      1: 'the makes walked free queue rhythm 42 1.5', 2: 'happy party boxes judges pages dishes riches tables wanted added handled caf\u00e9 table',
      3: 'beautiful banana',
    };
    for (const [n, list] of Object.entries(syllables))
      for (const word of list.split(' ')) assert.equal(summary(`(${word}).`).grade, Number((0.39 + 11.8 * n - 15.59).toFixed(1)), word);
  });
  test('inner apostrophes, hyphens, periods and underscores join a word', () => {
    // One word of two syllables, not two words of one
    for (const word of ["can'ta", 'can\u2019ta', 'cat-cat', 'cat.cat', 'cat_cat']) assert.equal(summary(`${word}.`).grade, 8.4, word);
  });
  test('is null without prose', () => {
    for (const text of ['', '# Title', FENCE, badge, '| a |\n| - |\n| b |']) assert.equal(summary(text).grade, null, text);
  });
  test('warns only above 12, using the unrounded value', () => {
    // 0.39 * W + 11.8 * S / W - 15.59, for W words in one sentence with S syllables
    const text = (w, s) => `${[...Array(s - w).fill('table'), ...Array(2 * w - s).fill('cat')].join(' ')}.`;
    const grade = (w, s) => 0.39 * w + (11.8 * s) / w - 15.59;
    let over; let under;
    for (let w = 10; w < 80; w++)
      for (let s = w; s <= 2 * w; s++) {
        const g = grade(w, s);
        if (g > 12.0001 && g < 12.05) over ??= [w, s];
        if (g > 11.95 && g < 11.9999) under ??= [w, s];
      }
    assert.deepEqual(found(text(...over), 'reading-grade'), ['1 reading-grade']);
    assert.equal(summary(text(...over)).grade, 12);
    assert.match(lint(text(...over), lexicon).findings[0].message, new RegExp(grade(...over).toFixed(2)));
    assert.deepEqual(found(text(...under), 'reading-grade'), []);
  });
});

describe('badge-count', () => {
  test('limit is 7, reported at the 8th', () => {
    expectFindings(Array(7).fill(badge).join('\n'));
    for (const n of [8, 9]) expectFindings(Array(n).fill(badge).join('\n'), '8 badge-count');
    expectFindings(`<img src="https://img.shields.io/x" alt="a">\n\n${Array(7).fill(badge).join('\n')}`, '9 badge-count');
  });
  const count = (n, ...texts) => { for (const t of texts) assert.equal(summary(t).badges, n, t); };
  test('every badge host', () => {
    for (const host of `img.shields.io badgen.net badge.fury.io codecov.io coveralls.io travis-ci.org travis-ci.com circleci.com
      ci.appveyor.com snyk.io sonarcloud.io badge.buildkite.com goreportcard.com readthedocs.org nodei.co packagephobia.com
      poser.pugx.org`.split(/\s+/)) count(1, `![a](https://${host}/x)`);
  });
  test('what is a badge', () => {
    count(1,
      '![a](https://badge.buildkite.com/x)', '![a](http://sub.codecov.io/x)', '![a](https://IMG.shields.io/x)',
      '![a](https://github.com/o/r/actions/workflows/ci.yml/badge.svg?branch=main)', '![a](https://x.org/badge.png#x)',
      '![a](https://x.org/badges/a.svg)', '![a](https://x.org/badge/a.svg)', '![a][b]\n\n[b]: https://img.shields.io/x "t"',
      '![b][]\n\n[B]: <https://img.shields.io/x>', '![b]\n\n[b]: https://img.shields.io/x',
      '<img src="https://img.shields.io/x" alt="a">', '[![a](https://img.shields.io/x)](https://x.org)',
      '<a href="x"><img\n alt="a" src=\'https://img.shields.io/x\' /></a>');
    count(0,
      '![a](https://x.org/banner.png)', '![a](docs/badge.svg)', '![a](https://notimg.shields.io.evil.org/x)',
      '![a](https://xcodecov.io/x)', '![a](https://x.org/a.png?u=/badge/)', '![a](https://x.org/mybadges.svg)',
      '[a](https://img.shields.io/x)', '![a][none]', '\\![a](https://img.shields.io/x)');
  });
});

describe('visual-gap', () => {
  const gap = (text, ...lines) => assert.deepEqual(found(text, 'visual-gap'), lines.map((l) => `${l} visual-gap`));
  test('limit is 600 words, reported once at the 601st', () => {
    gap(words(600));
    gap(words(601), 121);
    gap(words(1900), 121);
  });
  test('each visual restarts the count', () => {
    for (const visual of [FENCE, '~~~\nx\n~~~', '```mermaid\nx\n```', '    indented code', '<pre>x</pre>', '| a |\n| - |\n| b |',
      '<table><tr><td>a</td></tr></table>', '<svg><text>hi</text></svg>', '![Shot](a.png)', '<img alt="Shot" src="a.png">',
      '![Shot][s]\n\n[s]: a.png']) {
      gap(`${words(600)}\n\n${visual}\n\n${words(600)}`);
      assert.equal(found(`${words(600)}\n\n${visual}\n\n${words(601)}`, 'visual-gap').length, 1, visual);
      assert.equal(found(`${words(601)}\n\n${visual}\n\n${words(601)}`, 'visual-gap').length, 2, visual);
    }
  });
  test('visuals of different kinds count in the order of the page', () => {
    gap(`${words(400)}\n\n![Shot](a.png)\n\n${words(400)}\n\n${FENCE}\n\n${words(400)}`);
  });
  test('badges and inline code are no visuals', () => {
    for (const x of [badge, '`code`', '<code>x</code>']) assert.equal(found(`${words(300)}\n\n${x}\n\n${words(301)}`, 'visual-gap').length, 1, x);
  });
  test('table text is not counted, but banned words in it are reported', () => {
    const table = `| ${Array(650).fill('cat').join(' ')} |\n| --- |\n| robust |`;
    expectFindings(`${table}\n\nA short end.`, '3 banned-word');
    gap(`<table><tr><td>${words(650)}</td></tr></table>\n\nA short end.`);
  });
  test('list numbers are not counted', () => gap(Array(60).fill(`1. ${Array(10).fill('cat').join(' ')}`).join('\n')));
});

describe('masking', () => {
  const D = 'delve — it';
  const hidden = {
    'fenced code': `\`\`\`\n${D}\n\`\`\``, 'tilde fence': `~~~js\n${D}\n~~~`, 'longer fence': `\`\`\`\`\n\`\`\`\n${D}\n\`\`\`\``,
    'unclosed fence': `\`\`\`\n${D}`, 'fence in a list': `- a\n\n  \`\`\`\n  ${D}\n  \`\`\``, 'fence in a quote': `> \`\`\`\n> ${D}\n> \`\`\``,
    'indented code': `a\n\n    ${D}\n\n    ${D}`, '<pre>': `<pre>\n${D}\n\n${D}</pre>`, '<code>': `a <code>${D}</code>`,
    'inline code': `a \`${D}\` and \`\`x \` ${D}\`\``, 'inline code over two lines': `a \`x\n${D}\` b`,
    comment: `<!-- ${D}\n\n${D} -->`, 'unclosed comment': `<!-- ${D}`,
    'link target': '[a](delve.md) [a](<delve it.md>) [a](x "delve it") [a][delve]\n\n[delve]: delve.md "delve"',
    'autolink and bare URL': '<https://x.org/delve> https://x.org/delve www.delve.com/x', 'HTML tag': '<a href="x" title="delve">a</a>',
    'alt text': '![delve](a.png) <img alt="delve — it" src="a.png">',
    'struck-through text': `~~${D}\nand delve~~ <del>${D}</del> <s>${D}</s>`,
    '<svg>, <style>, <script>': `<svg><text>${D}</text></svg><style>/* ${D} */</style>\n<script>\n${D}\n</script>`,
  };
  for (const [name, text] of Object.entries(hidden))
    test(`${name} is not prose`, () => {
      expectFindings(text);
      if (!name.startsWith('unclosed')) expectFindings(`x\n\n${text}\n\nWe delve.`, `${text.split('\n').length + 4} banned-word`);
    });

  test('text that only looks masked is still checked', () => {
    expectFindings('- item\n\n    delve in the list', '3 banned-word');
    expectFindings('text\n    delve as continuation', '2 banned-word');
    expectFindings('a ` delve', '1 banned-word');
    expectFindings('a ` b\n\ndelve ` c', '3 banned-word');
    expectFindings('a \\` delve ` b', '1 banned-word');
    expectFindings('~~a\n\ndelve~~', '3 banned-word');
    expectFindings('[a][delve]', '1 banned-word');
    expectFindings('> ```\n> x\n\ndelve', '4 banned-word');
    expectFindings('[^1]: delve', '1 banned-word');
  });
  test('comments and code do not open each other', () => {
    expectFindings('<!-- ``` -->\n\ndelve', '3 banned-word');
    expectFindings('<!-- ` -->\n\ndelve ` x', '3 banned-word');
    expectFindings('```\n<!--\n```\n\ndelve', '5 banned-word');
    expectFindings('`<!--` delve', '1 banned-word');
  });
  test('structure inside comments, code and <script> has no effect', () => {
    for (const [a, b] of [['<!--', '-->'], ['```', '```'], ['<script>', '</script>']]) {
      const text = `${a}\n![](x.png)\n# Problem\n<img src="x">\n${Array(9).fill(badge).join('\n')}\n${b}`;
      expectFindings(text);
      assert.equal(summary(text).badges, 0);
    }
    assert.equal(found(`${words(400)}\n\n<!--\n${FENCE}\n-->\n\n${words(400)}`, 'visual-gap').length, 1);
  });
  test('wording and structural rules both see a line with an image', () => expectFindings('![](a.png) delve', '1 banned-word', '1 empty-alt'));
});

describe('structure as on GitHub', () => {
  const T = '\n\nWe delve.\n\n![](x.png)';
  const long = 'One is. Two is. Three is. Four is. Five is.';
  const cases = [
    ['a backslash before a line break escapes no fence', `Run:\\\n\`\`\`sh\nrobust\n\`\`\`${T}`, '6 banned-word', '8 empty-alt'],
    ['a fence inside a fenced example does not close it', `\`\`\`md\n1. a\n\n    \`\`\`sh\n    x\n    \`\`\`\n> \`\`\`\n> \`\`\`\n\`\`\`${T}`, '11 banned-word', '13 empty-alt'],
    ['deeply indented backticks open no fence', 'Text\n        ```\nWe delve.', '3 banned-word'],
    ['escaped tags are text', `Use \\<svg>, \\<del>, \\<s> and \\<img>.${T}`, '3 banned-word', '5 empty-alt'],
    ['a rule after a list or quote makes no heading', `- ${long}\n---\n\n> ${long}\n---`, '1 long-paragraph', '4 long-paragraph'],
    ['a list or quote ends a table', `| a |\n| - |\n| b |\n- ${long}\n\n| a |\n| - |\n> ${long}`, '4 long-paragraph', '8 long-paragraph'],
    ['a table row may start with an inline tag', 'K | A\n--- | ---\n<kbd>A</kbd> | One. Two.\n<kbd>B</kbd> | Three. Four.\n<kbd>C</kbd> | Five.'],
    ['text above a table is a paragraph', `${long}\n| a |\n| - |\n| One. Two. Three. Four. Five. |`, '1 long-paragraph'],
    ['code spans do not cross list items, headings or cells', '1. The ` key\n2. We delve\n3. The ` key\n\nA `\n---\nWe delve `\n\n| a ` b | delve ` |\n| - | - |\n| a ` b | delve ` |', '2 banned-word', '7 banned-word', '9 banned-word', '11 banned-word'],
    ['a code span in the last paragraph before a table', 'a `delve` b\nx `delve` | y\n--- | ---\n`delve` | `delve`'],
    ['indented code after a list and a heading', '- a\n## H\n\n    delve'],
    ['indented code in a quote', '> a\n>\n>     delve'],
    ['definitions in quotes and lists', '![][r]\n\n> [r]: https://a.b/delve.png\n\n- [delve]: https://a.b/x', '1 empty-alt'],
    ['a table ends at a heading', '| a |\n| - |\n| b |\n# Problem', '4 problem-solution-heading'],
    ['heading forms', '<h3>Problem</h3>\n\nProblem\n-\n\n## Solution?\n\n## _Problem_', '1 problem-solution-heading', '3 problem-solution-heading', '6 problem-solution-heading', '8 problem-solution-heading'],
    ['indented code after a list ends', '- a\n\nText.\n\n    delve'],
    ['indented code with a tab', 'a\n\n\tdelve'],
    ['indented code at the start', '    delve'],
    ['indented code after a rule of stars', '* * *\n\n    delve'],
    ['unclosed and upper-case <pre>', '<PRE>delve</PRE>\n\n<pre>\na\n\ndelve'],
    ['three backticks on one line are inline code', '```x``` delve', '1 banned-word'],
    ['backticks in an HTML attribute open nothing', '<a title="`">x</a> `delve`'],
    ['an image with an undefined reference or a blank line is text', '![delve][none]\n\n![a\n\ndelve](x)', '1 banned-word', '5 banned-word'],
    ['a heading ending in other punctuation', '## Problem\u2026', '1 problem-solution-heading'],
    ['a heading with code says more', '## Solution: `retry()`\n\n### Problem `E404`\n\n<h2>Solution <code>x</code></h2>'],
    ['a heading in an HTML table', '<table><tr><td>\n\n### The Problem\n\nx\n\n</td></tr></table>', '3 problem-solution-heading'],
    ['an inline region does not split its paragraph', 'One is. Two is. <!-- grfp-lint-disable -->x<!-- grfp-lint-enable --> Three is. Four is. Five is.', '1 long-paragraph'],
    ['sentences may end in links and before footnote marks', 'See [one.](https://x.y) Two is.[^1] Three is. ~~x~~ Four is.\n[Five](x) is.', '1 long-paragraph'],
    ['each footnote is its own paragraph', '[^1]: One is. Two is.\n[^2]: Three is. Four is.\n[^3]: Five is.'],
    ['a loose list goes on after a second paragraph', '1. One is. Two is.\n\n   Three is. Four is.\n2. Five is. Six is.\n3. Seven is.'],
    ['email addresses and URLs in table cells', 'Ask jodie.foster@example.com.\n\n|Site|Note|\n|---|---|\n|https://a.dev|Robust|', '5 banned-word'],
    ['a comment that ends mid-line', 'a <!-- x\ny --> delve <!-- `\n --> `delve` delve', '2 banned-word', '3 banned-word'],
  ];
  for (const [name, text, ...expected] of cases) test(name, () => expectFindings(text, ...expected));
});

describe('forms seen in real READMEs', () => {
  const five = 'A is. B is. C is. D is. E is.';
  const cases = [
    // [what, text, ...findings]
    ['a mentioned <script> or <style> hides nothing after it', 'Add a <script> tag.\n\nA robust tool.\n\n<style>\n\n## Problem', '3 banned-word', '7 problem-solution-heading'],
    ['two mentions do not hide what is between them', 'No <script> tag.\n\nA robust tool.\n\nEnd with </script> here.', '3 banned-word'],
    ['a real one is hidden, blank lines too', '<script>\na\n\ndelve\n</script>\n\nWe <style>robust</style> delve.', '7 banned-word'],
    ['a mentioned <svg> hides nothing', 'Use <svg> here.\n\nWe delve.', '3 banned-word'],
    ['backslash hard break', 'A is. B is. C is. D is.\\\nE is.', '1 long-paragraph'],
    ['line of a paragraph after an alert marker', `> [!NOTE]\n> ${five}`, '2 long-paragraph'],
    ['line of a paragraph after an HTML heading', `<h2>Title</h2>\n${five}`, '2 long-paragraph'],
    ['line of a paragraph after <pre>', `<pre>\nx\n</pre>\n${five}`, '4 long-paragraph'],
    ['URLs of any scheme', 'Clone git://x.y/robust.git, ssh://git@x.y/robust or git@x.com:robust/x.git.'],
    ['tab after a list marker', '-\tdelve\n  ```\n| ![](x) | delve |\n', '1 banned-word'],
    ['no image across list items', '![a\n- delve\nb](x)', '2 banned-word'],
    ['an image inside a failed one', '![a\n\n| ![](x) | delve |\nb](x)', '3 banned-word', '3 empty-alt'],
    ['no space between attributes', '<p><img src="robust.png" width="260"alt=""></p>', '1 empty-alt'],
    ['no space between attributes, with alt', '<p><img src="robust.png" width="260"alt="Logo"></p>'],
    ['stray quote and comma', '<p><img src="robust.png"" alt="a", width="1"></p>'],
    ['"=" in an unquoted value', '<a href=watch?v=robust>video</a>'],
    ['a tag does not cross a blank line', 'if a <b is\n\nrobust\n\nand c > d', '3 banned-word'],
    ['<table> typed for </table>', `<table>\n<tr><td>a</td></tr>\n<table>\n\n## Docs\n\n${five}`, '7 long-paragraph'],
    ['a table inside a cell', `<table><tr><td><table><tr><td>${five}</td></tr></table></td><td>${five}</td></tr></table>`],
    ['indented code after a heading', '## Options\n    -h  navigate\n'],
    ['indented code after a rule', 'a\n\n---\n    navigate\n'],
    ['indented code after a fence', '```\na\n```\n    navigate\n'],
    ['an indented line of a paragraph is no code', 'Text\n    navigate\n', '2 banned-word'],
    ['indented code in a list item', '1. Install it:\n\n        tool navigate --all\n\n2. Next\n'],
    ['a second paragraph in a list item is no code', '1. Install it:\n\n   We navigate.\n\n      We delve.\n', '3 banned-word', '5 banned-word'],
    ['HTML heading closed with another level', `<h1>Name</h2>\n\n${five}\n\n<h2>The Problem</h2>\n\n<h1>Other</h1>`, '3 long-paragraph', '5 problem-solution-heading'],
    ['emoji shortcode is no sentence', 'Fast. Small. Safe. Free. :rocket:'],
    ['emoji shortcode in a heading', '### Problem :boom:', '1 problem-solution-heading'],
    ['a time is no shortcode', 'At 10:delve:30 it runs.', '1 banned-word'],
    ['single tildes', '~robust~ tool'],
    ['tildes for "about"', 'Takes ~5 robust minutes or ~10.', '1 banned-word'],
    ['two "about" tildes after a bracket', 'Fast (~5 ms), robust and small (~10 KB).', '1 banned-word'],
    ['two "about" tildes in bold', 'It is **~10x** faster, robust and **~5x** smaller.', '1 banned-word'],
    ['two "about" tildes in table cells', '| a | b | c |\n|---|---|---|\n| 1~5 | robust | 5~10 |', '3 banned-word'],
    ['tildes in URLs', 'See https://a.edu/~bob for a robust tool by https://b.edu/~amy.', '1 banned-word'],
    ['Markdown right after </pre>', '<pre>\nx\n</pre>\n## Problem\n\nok', '4 problem-solution-heading'],
    ['a fence right after </pre>', '<pre>\n$ x\n</pre>\n```sh\nnpm i\n\ndelve\n```\n\n## Problem', '10 problem-solution-heading'],
    ['a list right after </pre>', '<pre>\nx\n</pre>\n- A is. B is.\n- C is. D is. E is.'],
    ['Markdown right after </style>', '<style>\na{}\n</style>\n## Problem', '4 problem-solution-heading'],
    ['a comment inside an HTML block does not end it', '<p align="center">\n  <!-- badges -->\n    <img src="logo.png">\n    A robust tool.\n</p>', '3 empty-alt', '4 banned-word'],
    ['</pre> inside an HTML block does not end it', '<table>\n  <tr>\n    <td>\n      <pre>\n      npm i\n      </pre>\n      <img src="logo.png">\n      A robust tool.\n    </td>\n  </tr>\n</table>', '7 empty-alt', '8 banned-word'],
    ['a union type is no tag', 'It returns Promise<string | robust> here.', '1 banned-word'],
    ['<script> that starts a list item', '- <script> and its content\n- robust handlers\n\n## Problem\n\n```html\n<script>alert(1)</script>\n```', '2 banned-word', '4 problem-solution-heading'],
    ['unclosed <pre> in a quote ends with it', '> <pre>\n> delve\n\nWe delve.', '4 banned-word'],
    ['"<!--" in a sentence is text', 'Comments start with <!-- in HTML.\n\nA robust tool.\n\n<!-- toc -->\n\ndelve', '3 banned-word', '7 banned-word'],
    ['an unclosed comment at the start of a line hides the rest', 'Text\n\n<!-- robust\n\ndelve'],
    ['an unclosed comment in a list item ends with it', '- <!-- robust\n\nWe delve.', '3 banned-word'],
    ['Markdown image in an HTML block is text', '<div align="center">\n![](logo.png)\n</div>\n\n![](b.png)', '5 empty-alt'],
    ['a separator period', '**[A](#a)** .\n**[B](#b)** .\n**[C](#c)** .\n**[D](#d)** .\n**[E](#e)**'],
    ['a period after a link is no separator', 'See [a](b). See [a](b). See [a](b). See [a](b). See [a](b).', '1 long-paragraph'],
  ];
  for (const [name, text, ...expected] of cases) test(name, () => expectFindings(text, ...expected));
  test('a shortcode does not change the grade', () => assert.equal(summary('Fast tools. :rocket:').grade, summary('Fast tools.').grade));
});

describe('exemptions', () => {
  test('grfp-allow covers an entry with all its forms, in the whole file', () => {
    expectFindings('Landscape.\n\n<!-- grfp-allow: landscape -->\n\nLandscapes delve.', '5 banned-word');
    expectFindings('<!-- grfp-allow: Landscapes , game changer,nonsense -->\n\nLandscape, game-changing, robust.', '3 banned-word');
    expectFindings('<!-- grfp-allow: nonsense -->\n\nDelve.', '3 banned-word');
  });
  const off = '<!-- grfp-lint-disable -->'; const on = '<!-- grfp-lint-enable -->';
  test('a region hides everything in it', () => {
    const text = `${off}\nDelve — ![](a.png)\n\n# Problem\n\n${Array(9).fill(badge).join('\n')}\n\nA. B. C. D. E.\n${on}\n\nDelve.`;
    expectFindings(text, `${text.split('\n').length} banned-word`);
    assert.equal(summary(text).badges, 0);
    assert.equal(found(`${words(400)}\n\n${off}\n${FENCE}\n${words(700)}\n${on}\n\n${words(400)}`, 'visual-gap').length, 1);
  });
  test('several regions, and stray comments', () => {
    expectFindings(`${on}\ndelve\n${off}\ndelve\n${off}\ndelve\n${on}\ndelve\n${on}\n${off}\ndelve\n${on}`, '2 banned-word', '8 banned-word');
    expectFindings(`${off}\na\n${on}\n${off}\ndelve`, '4 unclosed-region', '5 banned-word');
  });
  test('examples in code do nothing', () => {
    expectFindings('`<!-- grfp-allow: delve -->`\n\n```\n<!-- grfp-lint-disable -->\n```\n\ndelve', '7 banned-word');
  });
  test('an unclosed fence in a region covers the enable comment', () => {
    expectFindings(`${off}\n\`\`\`\ndelve\n${on}\n\ndelve`, '1 unclosed-region');
  });
});

describe('lexicon', () => {
  test('has 15 entries, each with its own word as a form and a replacement', () => {
    assert.equal(lexicon.length, 15);
    for (const { word, forms, replacements } of lexicon) {
      assert.ok(forms.includes(word.toLowerCase()), word);
      assert.ok(forms.every((f) => f === f.toLowerCase()), word);
      assert.ok(replacements.length > 0, word);
    }
  });
  const forms = `delve delves delved delving tapestry tapestries seamless seamlessly seamlessness unleash unleashes unleashed
    unleashing elevate elevates elevated elevating landscape landscapes landscaped landscaping testament testaments foster fosters
    fostered fostering spearhead spearheads spearheaded spearheading game-changer game-changers game-changing robust robustly
    robustness navigating navigate navigates navigated leverage leverages leveraged leveraging cutting-edge empower empowers
    empowered empowering`.split(/\s+/);
  test('every form is reported', () => {
    for (const f of forms) expectFindings(`The ${f} one.`, '1 banned-word');
    assert.equal(lexicon.flatMap((e) => e.forms).length, forms.length);
  });
  test('related nouns are not banned', () => expectFindings('Navigation, elevation, power and lever.'));
  test('a hyphen also matches spaces and one line break', () => {
    expectFindings('A game changer, cutting  edge.', '1 banned-word', '1 banned-word');
    expectFindings('A game\nchanger.\n\nIt is cutting \n edge.', '1 banned-word', '4 banned-word');
    expectFindings('> A game\n> changer.', '1 banned-word');
    expectFindings('A game\n\nchanger.');
    expectFindings('A game `x` changer.');
    expectFindings('A game <b>changer</b>.', '1 banned-word');
  });
  test('the word tables in the style guide and README list the same words', () => {
    const expected = lexicon.map((e) => e.word).sort();
    for (const file of ['skills/pen-wielding/references/style-guide.md', 'README.md']) {
      const lines = read(file).split('\n');
      const cell = (line) => line.split('|')[1]?.replaceAll('*', '').trim();
      const start = lines.findIndex((l) => l.startsWith('|') && ['Word', 'Banned Word'].includes(cell(l)));
      assert.notEqual(start, -1, `${file} has no word table`);
      const rows = lines.slice(start + 2);
      const end = rows.findIndex((l) => !l.startsWith('|'));
      assert.deepEqual(rows.slice(0, end === -1 ? undefined : end).map(cell).sort(), expected, file);
    }
  });
});

describe('command line', () => {
  const dir = mkdtempSync(join(tmpdir(), 'grfp-lint-'));
  after(() => rmSync(dir, { recursive: true }));
  const file = (name, text) => { writeFileSync(join(dir, name), text); return join(dir, name); };
  const cli = (...args) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

  test('exit 0 without errors, also with warnings', () => {
    assert.equal(cli(file('ok.md', 'The cat sat.')).status, 0);
    const r = cli(file('warn.md', 'A is. B is. C is. D is. E is.'));
    assert.equal(r.status, 0);
    assert.match(r.stdout, /warn\.md:1 warning long-paragraph .+\n[^]*0 errors, 1 warning\b.*grade -?\d+\.\d/);
  });
  test('exit 1 with errors', () => {
    const r = cli(file('bad.md', 'a\n\nWe delve.'));
    assert.equal(r.status, 1);
    assert.match(r.stdout, /bad\.md:3 error banned-word .+/);
  });
  test('exit 2, with a message on stderr only', () => {
    for (const args of [[], [join(dir, 'missing.md')], [dir], ['a', 'b'], [file('ok.md', 'x'), '--nope'], ['--json']]) {
      const r = cli(...args);
      assert.equal(r.status, 2, args.join(' '));
      assert.notEqual(r.stderr, '');
      assert.equal(r.stdout, '');
    }
  });
  test('--json', () => {
    const path = file('j.md', `${badge}\n\nWe delve.`);
    const out = JSON.parse(cli(path, '--json').stdout);
    assert.deepEqual(Object.keys(out), ['file', 'findings', 'summary']);
    assert.equal(out.file, path);
    assert.deepEqual([out.findings[0].line, out.findings[0].rule], [3, 'banned-word']);
    assert.deepEqual(Object.keys(out.summary), ['errors', 'warnings', 'badges', 'grade']);
    assert.deepEqual([out.summary.errors, out.summary.badges], [1, 1]);
  });
  test('the upstream README has 20 banned words on 18 lines, the same each time', () => {
    const first = cli(UPSTREAM, '--json');
    assert.equal(first.status, 1);
    const banned = JSON.parse(first.stdout).findings.filter((f) => f.rule === 'banned-word');
    assert.equal(banned.length, 20);
    assert.equal(new Set(banned.map((f) => f.line)).size, 18);
    assert.equal(cli(UPSTREAM, '--json').stdout, first.stdout);
  });
  test('below Node.js 20', () => {
    assert.equal(run({ args: [file('ok.md', 'The cat sat.')], version: '20.0.0' }).code, 0);
    assert.equal(run({ args: [UPSTREAM], version: '19.9.0' }).code, 2);
    const r = run({ args: [UPSTREAM], version: '18.19.0' });
    assert.equal(r.code, 2);
    assert.equal(r.stdout, '');
    assert.match(r.stderr, /needs Node\.js 20 or later/);
    const event = JSON.stringify({ tool_input: { file_path: UPSTREAM } });
    assert.deepEqual(run({ args: ['--hook'], version: '18.19.0', readStdin: () => event }), { code: 0, stdout: '', stderr: '' });
  });
});

describe('hook', () => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'grfp-hook-')));
  const link = `${root}-link`;
  symlinkSync(root, link);
  after(() => { rmSync(root, { recursive: true }); rmSync(link); });
  mkdirSync(join(root, '.grfp'));
  mkdirSync(join(root, 'docs'));
  const DRAFT = join(root, '.grfp/README.draft.md');
  const README = join(root, 'README.md');
  const put = (path, text) => writeFileSync(path, text);
  const status = (s) => put(join(root, '.grfp/5-record.md'), `---\nphase: pen-wielding\nstatus: ${s}\ncommit: none\n---\n\nstatus: draft\n`);
  const hook = (path, { input, env = { CLAUDE_PROJECT_DIR: root }, cwd } = {}) => {
    const r = spawnSync(process.execPath, [SCRIPT, '--hook'], {
      input: input ?? JSON.stringify({ cwd, tool_input: { file_path: path } }), encoding: 'utf8', env: { PATH: process.env.PATH, ...env },
    });
    assert.deepEqual([r.status, r.stderr], [0, '']);
    return r.stdout;
  };
  const blocks = (out) => { const o = JSON.parse(out); assert.equal(o.decision, 'block'); assert.match(o.reason, /1 error banned-word/); };
  const BAD = 'We delve.'; const WARN = 'A is. B is. C is. D is. E is.';

  test('the draft is always checked', () => {
    put(DRAFT, BAD);
    for (const s of ['draft', 'approved', 'outdated']) { status(s); blocks(hook(DRAFT)); }
    rmSync(join(root, '.grfp/5-record.md'));
    blocks(hook(DRAFT));
  });
  test('all findings are in the reason', () => {
    put(DRAFT, `${BAD}\n\n${WARN}\n\n— x`);
    const { reason } = JSON.parse(hook(DRAFT));
    for (const rule of ['banned-word', 'long-paragraph', 'em-dash']) assert.match(reason, new RegExp(rule));
  });
  test('warnings only are added as context', () => {
    put(DRAFT, WARN);
    const o = JSON.parse(hook(DRAFT));
    assert.equal(o.decision, undefined);
    assert.equal(o.hookSpecificOutput.hookEventName, 'PostToolUse');
    assert.match(o.hookSpecificOutput.additionalContext, /long-paragraph/);
  });
  test('no findings, no output', () => { put(DRAFT, 'The cat sat.'); assert.equal(hook(DRAFT), ''); });
  test('README.md is checked only while the record is a draft', () => {
    put(README, BAD);
    status('draft'); blocks(hook(README));
    for (const s of ['approved', 'outdated', 'done']) { status(s); assert.equal(hook(README), '', s); }
    rmSync(join(root, '.grfp/5-record.md'));
    assert.equal(hook(README), '');
  });
  test('other files are ignored', () => {
    status('draft');
    for (const path of ['docs/README.md', 'CHANGELOG.md', 'docs/README.draft.md', '.grfp/1-facts.md']) {
      put(join(root, path), BAD);
      assert.equal(hook(join(root, path)), '', path);
    }
  });
  test('a symlinked root matches, from either side', () => {
    status('draft'); put(DRAFT, BAD); put(README, BAD);
    blocks(hook(join(link, '.grfp/README.draft.md')));
    blocks(hook(join(link, 'README.md')));
    blocks(hook(README, { env: { CLAUDE_PROJECT_DIR: link } }));
  });
  test('CLAUDE_PROJECT_DIR wins over the event cwd', () => { put(DRAFT, BAD); blocks(hook(DRAFT, { cwd: join(root, 'docs') })); });
  test('without CLAUDE_PROJECT_DIR, the root is the event cwd', () => {
    put(DRAFT, BAD);
    blocks(hook(DRAFT, { env: {}, cwd: root }));
    assert.equal(hook(DRAFT, { env: {}, cwd: join(root, 'docs') }), '');
  });
  test('a README with another letter case is checked under its own name', () => {
    const other = join(root, 'other'); mkdirSync(join(other, '.grfp'), { recursive: true });
    put(join(other, '.grfp/5-record.md'), '---\nstatus: draft\n---\n');
    put(join(other, 'readme.md'), BAD);
    blocks(hook(join(other, 'readme.md'), { env: { CLAUDE_PROJECT_DIR: other } }));
  });
  test('bad input gives no output', () => {
    for (const input of ['', '{', '[]', 'null', '{}', '{"tool_input":{}}', '{"tool_input":{"file_path":7}}']) assert.equal(hook(null, { input }), '', input);
    rmSync(DRAFT);
    assert.equal(hook(DRAFT), '');
  });

  const COMMAND = 'command -v node >/dev/null 2>&1 && node "${CLAUDE_PLUGIN_ROOT}/scripts/grfp-lint.mjs" --hook 2>/dev/null || true';
  test('pen-wielding declares the hook', () => {
    const frontmatter = read('skills/pen-wielding/SKILL.md').split('\n---\n')[0];
    assert.ok(frontmatter.includes(`hooks:\n  PostToolUse:\n    - matcher: "Write|Edit"\n      hooks:\n        - type: command\n          command: '${COMMAND}'\n          timeout: 10`));
  });
  const declared = (env) => spawnSync('/bin/sh', ['-c', COMMAND], {
    input: JSON.stringify({ tool_input: { file_path: DRAFT } }), encoding: 'utf8',
    env: { CLAUDE_PLUGIN_ROOT: ROOT, CLAUDE_PROJECT_DIR: root, ...env },
  });
  test('the declared command works, and is silent without node', () => {
    put(DRAFT, BAD);
    blocks(declared({ PATH: `${dirname(process.execPath)}:/usr/bin:/bin` }).stdout);
    const empty = join(root, 'empty'); mkdirSync(empty);
    const r = declared({ PATH: empty });
    assert.deepEqual([r.status, r.stdout, r.stderr], [0, '', '']);
  });
});

describe('comments and elements directly after a list item or quote', () => {
  // The scan used to go back to the start of the comment, until Node.js ran out of memory.
  const once = [
    '- <!-- a -->\n  b\n<!-- robust -->\n\ndelve', '- <!-- a -->\n\n  b\n<!-- robust -->\ndelve', '> <!-- a -->\n> b\n<!-- robust -->\ndelve',
    '- <pre>x</pre>\n  b\n<!-- robust -->\ndelve', '- <pre>\n<!-- robust -->\ndelve',
  ];
  for (const text of once) test(`ends: ${JSON.stringify(text)}`, () => expectFindings(text, `${text.split('\n').length} banned-word`));
  const hidden = [
    '- a\n<!-- robust\n\n## Problem\n\ndelve\n-->\n\nleverage', '> a\n<!-- robust\n\ndelve -->\n\nleverage',
    '- a\n<pre>\ndelve\n\nrobust\n</pre>\n\nleverage', '- a\n<script>\ndelve\n\nrobust\n</script>\n\nleverage', '- a\n<style>\n\nrobust\n</style>\n\nleverage',
  ];
  for (const text of hidden) test(`hides: ${JSON.stringify(text)}`, () => expectFindings(text, `${text.split('\n').length} banned-word`));
  test('a comment or <pre> after an unmarked line is hidden to its end', () => {
    for (const [open, close] of [['<!--', '-->'], ['<pre>', '</pre>']])
      expectFindings(`- <!-- a -->\n  b\nc\n\n  ${open}\n  delve — more\n  ${close}\n\nrobust`, '9 banned-word');
  });
  test('an indented line after an HTML block in a quote is code', () => expectFindings('> <details>\n    <pre>\n\nrobust', '4 banned-word'));
  test('text that goes on without the list mark is still one paragraph', () => expectFindings('- a game\nchanger', '1 banned-word'));
});

test('strikethrough can begin or end with a link, code or an image', () => {
  for (const text of ['~~[robust](https://x.y)~~ a', '~~robust `a`~~ b', '~~`a` robust~~ b', '~~a [robust][r]~~\n\n[r]: https://x.y', '~~robust ![x](a.png)~~', '~robust `a`~', '| a |\n| --- |\n| ~~`a` robust~~ |'])
    expectFindings(text);
});

test('two double tildes that mean "about" strike nothing', () => {
  expectFindings('about ~~5 min of robust work and ~~10 min of rest', '1 banned-word');
  expectFindings('It takes (~~5 minutes) for robust work and (~~10 minutes) for the rest.', '1 banned-word');
  expectFindings('~~robust~~, (~~delve~~) and a~~leverage~~b ~~very **robust**~~.');
});

test('the README of this plugin passes its own check', () => {
  const r = lint(read('README.md'), lexicon);
  assert.equal(r.summary.errors, 0, JSON.stringify(r.findings));
});
