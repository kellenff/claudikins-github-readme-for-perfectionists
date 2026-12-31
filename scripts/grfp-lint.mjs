// Style checker for READMEs. Rules, processing order and definitions:
// specs/001-resumable-readme-workflow/contracts/linter.md
import { readdirSync, readFileSync, realpathSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LEXICON = new URL('../skills/pen-wielding/references/lexicon.json', import.meta.url);

const BADGE_HOSTS = [
  'img.shields.io', 'badgen.net', 'badge.fury.io', 'codecov.io', 'coveralls.io', 'travis-ci.org', 'travis-ci.com', 'circleci.com',
  'ci.appveyor.com', 'snyk.io', 'sonarcloud.io', 'badge.buildkite.com', 'goreportcard.com', 'readthedocs.org', 'nodei.co',
  'packagephobia.com', 'poser.pugx.org',
];

// An escaped "<" or "!" starts nothing.
const UNESCAPED = String.raw`(?<!(?<!\\)\\)`;
// As a browser reads tags: a quote only counts after "=", and spaces between attributes may be missing.
// No blank lines, and no "|", as in the type Promise<string | void>.
const TAG_BODY = String.raw`<\/?[A-Za-z][A-Za-z0-9-]*(?=[\s/>])(?:=\s*(?:"[^"]*"|'[^']*')|=(?!\s*["'])|\n(?![ \t]*\r?\n)|[^=<>|\n])*>`;
const TAG_HERE = new RegExp(TAG_BODY, 'y');
const TAGS = new RegExp(UNESCAPED + TAG_BODY, 'g');
const BLOCK_TAG = /^<\/?(?:address|article|aside|blockquote|center|dd|details|div|dl|dt|figcaption|figure|footer|form|h[1-6]|header|hr|li|main|nav|ol|p|section|summary|table|tbody|td|tfoot|th|thead|tr|ul)(?![A-Za-z0-9-])/i;
const RULE = /^[ \t]*([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const DELIMITER_ROW = /^\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;
const ABBREVIATION = /(?:^|[^\p{L}\p{N}.])(?:e\.g|i\.e|etc|vs|cf|approx|no|mr|mrs|ms|dr|st)\.$/iu;
const EMOJI = /(?<![\p{L}\p{N}:]):(?:[+-]1|100|1234|[a-z0-9_+-]{0,40}[a-z][a-z0-9_+-]{0,40}):(?![\p{L}\p{N}:])/gu;
// ~text~ and ~~text~~, by GitHub's rules for what can open and close, so that "(~5 ms) and (~10 KB)" is no pair.
const struckBy = (run, body) => new RegExp(String.raw`(?:(?<![\p{L}\p{N}~\\])${run}(?![~\s])|(?<![~\\])${run}(?=[\p{L}\p{N}]))${body}(?:(?<=[^\s\\\p{P}\p{S}])${run}|(?<=[\p{P}\p{S}])(?<!\\)${run}(?![\p{L}\p{N}]))(?!~)`, 'gu');
const STRUCK_ONCE = struckBy('~', '[^~|]*');
const STRUCK_TWICE = struckBy('~~', String.raw`(?:(?!~~|\n[ \t>]*\r?\n)[^])+`);
const WORD = /[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’.\-_][\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu;
const DESTINATION = String.raw`(<[^<>\n]*>|(?:[^\s()\\]|\\.|\((?:[^\s()\\]|\\.)*\))*)`;
const TITLE = String.raw`(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^()\\]|\\.)*\))`;
const TARGET = String.raw`\(\s*${DESTINATION}(?:\s+${TITLE})?\s*\)`;
const IMAGE = new RegExp(String.raw`${UNESCAPED}!\[((?:[^\[\]\\]|\\[^]|\[[^\[\]]*\])*)\](?:${TARGET}|\[([^\[\]]*)\])?`, 'g');
const DEFINITION = new RegExp(String.raw`\[(?!\^)((?:[^\[\]\\\n]|\\.)+)\]:[ \t]*(?:\r?\n[ \t>]*)?(<[^<>\n]*>|\S+)(?:[ \t]+${TITLE}|[ \t]*\r?\n[ \t>]*${TITLE})?[ \t]*(?=\r?(?:\n|$))`, 'y');

const every = (text, regex) => [...text.matchAll(regex)].map((m) => ({ start: m.index, end: m.index + m[0].length, match: m }));
const within = (ranges, position) => ranges.some((r) => position >= r.start && position < r.end);

/** Replaces ranges with spaces, so that positions never move. With `mark`, each range starts with NUL, which ends a paragraph. */
function mask(text, ranges, mark = false) {
  let out = '';
  let from = 0;
  for (const { start, end } of [...ranges].sort((a, b) => a.start - b.start)) {
    if (end <= from) continue;
    const begin = Math.max(start, from);
    const blank = text.slice(begin, end).replace(/[^\n]/g, ' ');
    out += text.slice(from, begin) + (mark && blank[0] === ' ' ? `\0${blank.slice(1)}` : blank);
    from = end;
  }
  return out + text.slice(from);
}

function* linesOf(text) {
  for (let start = 0; start <= text.length; ) {
    const newline = text.indexOf('\n', start);
    const end = newline === -1 ? text.length : newline;
    yield { start, end, text: text.slice(start, end).replace(/\r$/, '') };
    start = end + 1;
  }
}

const indentOf = (text, at) => {
  let width = 0;
  for (; text[at] === ' ' || text[at] === '\t'; at++) width += text[at] === '\t' ? 4 - (width % 4) : 1;
  return { width, at };
};
const cellCount = (row) => row.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).length;

/**
 * Reads one line as GitHub does: first the quotes and list items around it, then the kind of block. `state` is
 * { stack, para, fence, table }, and is not changed. `para` is the open paragraph, if any.
 */
function readLine(text, start, state) {
  const newline = text.indexOf('\n', start);
  const end = newline === -1 ? text.length : newline;
  let stop = end;
  if (text[stop - 1] === '\r' && stop > start) stop--;
  let at = start;
  let matched = 0;
  const isBlank = (from) => !/\S/.test(text.slice(from, stop));

  for (const container of state.stack) {
    const indent = indentOf(text, at);
    if (container.quote) {
      if (indent.width > 3 || text[indent.at] !== '>') break;
      at = indent.at + (text[indent.at + 1] === ' ' && indent.at + 1 < stop ? 2 : 1);
    } else if (!isBlank(at)) {
      if (indent.width < container.indent) break;
      for (let width = 0; width < container.indent; at++) width += text[at] === '\t' ? 4 - (width % 4) : 1;
    }
    matched++;
  }

  const line = (kind, stack, extra) => ({ kind, start, end, content: at, state: { stack, ...extra } });
  if (state.fence && matched === state.stack.length) {
    const indent = indentOf(text, at);
    const closes = indent.width < 4 && state.fence.test(text.slice(indent.at, stop));
    return line('fence', state.stack, closes ? {} : { fence: state.fence });
  }
  if (isBlank(at)) return line('blank', state.stack.slice(0, matched), {});

  const stack = state.stack.slice(0, matched);
  const continues = matched === state.stack.length;
  let para = state.para;
  // Inside an HTML block, Markdown is only text until the next blank line.
  if (para?.html && continues) return line('text', stack, { para });
  let opened = false;
  for (;;) {
    const indent = indentOf(text, at);
    const rest = text.slice(indent.at, stop);
    if (indent.width > 3) break;
    if (rest[0] === '>') {
      stack.push({ quote: true });
      at = indent.at + (rest[1] === ' ' ? 2 : 1);
    } else {
      const footnote = rest.match(/^\[\^[^\]\s]+\]:[ \t]*/);
      const marker = !RULE.test(rest) && rest.match(/^([-*+]|(\d{1,9})[.)])([ \t]+|$)/);
      if (footnote) {
        stack.push({ indent: 4 });
        at = indent.at + footnote[0].length;
      } else if (marker && !(para && !opened && continues && ((marker[2] && marker[2] !== '1') || rest.length === marker[0].length))) {
        const column = indent.width + marker[1].length;
        let after = column;
        for (const space of marker[3]) after += space === '\t' ? 4 - (after % 4) : 1;
        const near = after > column && after - column < 5 && rest.length > marker[0].length;
        stack.push({ indent: near ? after : column + 1 });
        at = Math.min(indent.at + (near ? marker[0].length : marker[1].length + 1), stop);
      } else break;
    }
    opened = true;
    para = undefined;
  }

  const indent = indentOf(text, at);
  const rest = text.slice(indent.at, stop);
  if (!rest) return line('blank', stack, {});
  const html = rest.match(/^<\/?[A-Za-z][A-Za-z0-9-]*/) && (BLOCK_TAG.test(rest) || (!para && new RegExp(`^${TAG_BODY}[ \\t]*$`).test(rest)));
  if (indent.width < 4) {
    const ticks = rest.match(/^(?:`{3,}(?=[^`]*$)|~{3,})/)?.[0];
    if (ticks) return { ...line('fence', stack, { fence: new RegExp(`^${ticks[0]}{${ticks.length},}[ \\t]*$`) }), opens: true };
    if (/^#{1,6}(?:[ \t]|$)/.test(rest)) return line('heading', stack, {});
    if (para && !opened && continues && /^(?:=+|-+)[ \t]*$/.test(rest)) return line('underline', stack, {});
    if (RULE.test(rest)) return line('rule', stack, {});
    if (para && !opened && continues && DELIMITER_ROW.test(rest) && rest.includes('|')) {
      const head = text.slice(para.last, start).replace(/\r?\n$/, '');
      if (head.includes('|') && cellCount(head) === cellCount(rest)) return line('delimiter', stack, { table: true });
    }
  }
  if (state.table && continues && !opened && !BLOCK_TAG.test(rest)) return line('row', stack, { table: true });
  if (indent.width > 3 && (!para || (para.html && !continues))) return line('indented', stack, {});
  // A paragraph may go on without its list or quote marks, but not into a comment or <pre>, and an HTML block may not.
  const lazy = !para?.html && !(indent.width < 4 && /^<(?:!--|(?:pre|script|style)(?![A-Za-z0-9-]))/i.test(rest));
  if (para && !opened && !html && (continues || lazy)) return line('text', state.stack, { para: { ...para, last: at } });
  return { ...line('text', stack, { para: { last: at, html: Boolean(html) } }), opens: true };
}

/**
 * Step 1, and the block structure that later steps need. Code and comments are found in one scan: whichever opens first
 * wins, and an inline code span ends at latest where its paragraph does.
 */
function parseBlocks(text) {
  const code = [];
  const comments = [];
  const raw = []; // <script> and <style>
  const markers = [];
  const headings = [];
  const tables = [];
  const definitions = [];
  const paragraphs = [];
  const lineEnd = (at) => { const n = text.indexOf('\n', at); return n === -1 ? text.length : n; };
  let state = { stack: [] };
  let paragraph;
  let spanLimit; // where the open paragraph ends, once a code span needs it
  let table;

  /** Where a code span that opens on this line must end: with its paragraph, heading or table cell. */
  const limitOf = (line, at) => {
    const cell = (end) => { const pipe = text.slice(at, end).search(/(?<!\\)\|/); return pipe === -1 ? end : at + pipe; };
    if (line.kind === 'heading') return line.end;
    if (line.kind === 'row') return cell(line.end);
    if (spanLimit?.end >= at) return spanLimit.header ? cell(spanLimit.end) : spanLimit.end;
    let last = line;
    let header = false;
    for (let ahead = line; ahead.end < text.length; last = ahead) {
      ahead = readLine(text, ahead.end + 1, ahead.state);
      header = ahead.kind === 'delimiter';
      if (ahead.kind !== 'text' || ahead.opens) break;
    }
    // The line above a delimiter row is the table's header, not part of the paragraph.
    spanLimit = header && last !== line ? { end: last.start - 1 } : { end: last.end, header };
    return header && last === line ? cell(last.end) : spanLimit.end;
  };

  /** Where the list item or quote around this line ends, for elements and comments that begin a line. */
  const containerEnds = new Map();
  const containerEnd = (line) => {
    const { stack } = line.state;
    const container = stack.at(-1);
    if (!container) return text.length;
    // An end before this line is stale, because an unmarked line went on with a paragraph.
    if (!(containerEnds.get(container) >= line.end)) {
      let last = line;
      for (let ahead = line; ahead.end < text.length; last = ahead) {
        ahead = readLine(text, ahead.end + 1, { stack: ahead.state.stack });
        if (ahead.state.stack[stack.length - 1] !== container) break;
      }
      containerEnds.set(container, last.end);
    }
    return containerEnds.get(container);
  };
  let lastComment = Infinity; // no "-->" from here on

  for (let position = 0; position < text.length; ) {
    const line = readLine(text, position, state);
    state = line.state;
    markers.push({ start: line.start, end: line.content });
    const { kind, start, content } = line;
    let { end } = line;
    if (kind !== 'text' || line.opens) spanLimit = undefined;
    if (kind !== 'row') table = undefined;
    position = end + 1;

    if (kind === 'fence') {
      if (line.opens) code.push({ start: content, end, block: true, fence: true });
      else code.at(-1).end = end;
      continue;
    }
    if (kind === 'indented') {
      const previous = code.at(-1);
      if (previous?.indented && !text.slice(previous.end, start).trim()) previous.end = end;
      else code.push({ start: content, end, block: true, indented: true });
      continue;
    }
    if (kind === 'blank' || kind === 'rule') continue;
    if (kind === 'underline') {
      paragraphs.pop();
      headings.push({ start: paragraph.start, end, content: paragraph.start, contentEnd: start });
      paragraph = undefined;
      continue;
    }
    if (kind === 'delimiter') {
      table = { start: paragraph.last, end };
      tables.push(table);
      if (paragraph.last === paragraph.start) paragraphs.pop(); else paragraph.end = paragraph.last;
      paragraph = undefined;
      continue;
    }

    if (kind === 'heading') headings.push({ start: content, end, content: content + text.slice(content, end).match(/^[ \t]*#+/)[0].length, contentEnd: end });
    else if (kind === 'row') { if (table) table.end = end; }
    else {
      if (line.opens) {
        DEFINITION.lastIndex = indentOf(text, content).at;
        const match = DEFINITION.exec(text);
        if (match) {
          definitions.push({ start: match.index, end: DEFINITION.lastIndex, match });
          position = lineEnd(DEFINITION.lastIndex) + 1;
          state = { ...state, para: undefined };
          continue;
        }
        paragraph = { start: content, end, last: content, html: state.para.html };
        paragraphs.push(paragraph);
      }
      paragraph.end = end;
      paragraph.last = content;
    }

    // Inline content of this line
    let blockEnds = false;
    const inHtml = !line.opens && line.state.para?.html; // the HTML block goes on to the next blank line
    for (let at = content; at < end; ) {
      let next = at + 1;
      const leading = !text.slice(content, at).trim();
      if (text[at] === '\\') next = Math.min(at + 2, end);
      else if (text[at] === '`') {
        while (text[next] === '`') next++;
        const run = next - at;
        const limit = limitOf(line, next);
        for (const m of text.slice(next, limit).matchAll(/`+/g))
          if (m[0].length === run) { next += m.index + run; code.push({ start: at, end: next }); break; }
      } else if (text.startsWith('<!--', at)) {
        const close = at < lastComment ? text.indexOf('-->', at + 4) : -1;
        if (close === -1) lastComment = Math.min(lastComment, at);
        const limit = leading ? containerEnd(line) : limitOf(line, next);
        const closed = close !== -1 && close < limit;
        // In a sentence, one that does not close in its paragraph is text.
        if (closed || leading) {
          next = closed ? close + 3 : limit;
          comments.push({ start: at, end: next, text: text.slice(at, next), block: leading });
        }
      } else if (text[at] === '<') {
        TAG_HERE.lastIndex = at;
        const tag = TAG_HERE.exec(text)?.[0];
        if (tag) next = at + tag.length;
        const name = tag?.match(/^<(pre|code|script|style)(?![A-Za-z0-9-])/i)?.[1].toLowerCase();
        if (name && !tag.endsWith('/>')) {
          const within = name !== 'code' && leading ? containerEnd(line) : text.length;
          const close = text.slice(next, within).match(new RegExp(`</${name}\\s*>`, 'i'));
          const closed = close && next + close.index + close[0].length;
          if (name === 'pre' || name === 'code') {
            next = closed || (name === 'code' ? limitOf(line, next) : within);
            code.push({ start: at, end: next, block: name === 'pre' });
          } else if (closed && (leading || closed <= limitOf(line, next))) {
            // Without its end tag, or mentioned in a sentence, it is only a tag.
            raw.push({ start: at, end: closed });
            next = closed;
          }
          // As on GitHub, such a block ends on the line with its end tag, not at the next blank line.
          if (name !== 'code' && leading && next > at + tag.length) blockEnds = true;
        }
      }
      at = next;
      if (at > end) {
        // A comment or element went past this line. Go on after it, on the line where it ended.
        end = lineEnd(at);
        position = end + 1;
        if (paragraph && kind === 'text') paragraph.end = end;
        if (kind !== 'text' || (!inHtml && comments.at(-1)?.end === at && comments.at(-1).block)) state = { ...state, para: undefined, table: undefined };
      }
    }
    // A comment on its own line ends the paragraph, as on GitHub.
    if (!inHtml && (blockEnds || (comments.at(-1)?.block && comments.at(-1).start >= content))) state = { ...state, para: undefined };
  }
  return { code, comments, raw, markers, headings, tables, definitions, paragraphs };
}

/** Steps 2 and 3. */
function readExemptions(comments, length) {
  const allowed = [];
  const regions = [];
  let open;
  for (const comment of comments) {
    const allow = comment.text.match(/^<!--\s*grfp-allow:([^]*?)-->$/);
    if (allow) allowed.push(...allow[1].split(',').map(formKey));
    else if (/^<!--\s*grfp-lint-disable\s*-->$/.test(comment.text)) open ??= comment;
    else if (open && /^<!--\s*grfp-lint-enable\s*-->$/.test(comment.text)) {
      regions.push({ start: open.start, end: Math.min(comment.end, length) });
      open = undefined;
    }
  }
  return { allowed, regions, unclosed: open };
}

const formKey = (form) => form.trim().toLowerCase().replace(/[\s-]+/g, '-');
const labelKey = (label) => label.trim().toLowerCase().replace(/\s+/g, ' ');
const unwrap = (destination) => destination?.replace(/^<(.*)>$/, '$1');

function attribute(tag, name) {
  for (const [, key, double, single, bare] of tag.replace(/^<[A-Za-z0-9-]+/, '').matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>]+)))?/g))
    if (key.toLowerCase() === name) return double ?? single ?? bare ?? '';
  return undefined;
}

function isBadge(address) {
  if (!/^https?:\/\//i.test(address ?? '') || !URL.canParse(address)) return false;
  const { hostname, pathname } = new URL(address);
  const segments = pathname.split('/');
  return BADGE_HOSTS.some((h) => hostname === h || hostname.endsWith(`.${h}`))
    || segments.includes('badge') || segments.includes('badges') || /badge\.(?:svg|png)$/.test(pathname);
}

/** Elements with everything inside them. An unclosed one is only a tag, unless `open` says where one that starts there ends. */
const elements = (text, name, open) => {
  const out = [];
  let depth = 0;
  let start;
  let limit;
  for (const { start: at, end, match } of every(text, TAGS)) {
    if (match[0].match(/^<\/?([A-Za-z0-9-]+)/)[1].toLowerCase() !== name || match[0].endsWith('/>')) continue;
    if (depth && at >= limit) { out.push({ start, end: limit }); depth = 0; }
    if (match[0][1] !== '/') { if (depth++ === 0) { start = at; limit = open?.(at); } }
    else if (depth && --depth === 0) out.push({ start, end });
  }
  if (depth && open) out.push({ start, end: limit });
  return out;
};

/** A <table> outside a cell of the open one ends it, as in a browser. An unclosed table ends at its last row or cell. */
function htmlTables(tags) {
  const done = [];
  const open = [];
  for (const { start, end, match } of tags) {
    const [, close, tagName] = match[0].match(/^<(\/?)([A-Za-z0-9-]+)/);
    const name = tagName.toLowerCase();
    const table = open.at(-1);
    if (name === 'table' && !close) {
      if (table && !table.cell) done.push(open.pop());
      open.push({ start, end });
    } else if (table && /^(?:table|t[dhr]|thead|tbody|tfoot|caption)$/.test(name)) {
      table.end = end;
      table.cell = !close && /^t[dh]$/.test(name);
      if (name === 'table') done.push(open.pop());
    }
  }
  return [...done, ...open];
}

const headingText = (text) => text
  .replace(TAGS, ' ').replace(EMOJI, ' ')
  .replace(new RegExp(String.raw`\[([^\[\]]*)\](?:${TARGET}|\[[^\[\]]*\])?`, 'g'), '$1')
  .replace(/[*_~>]/g, ' ').replace(/[\s\p{P}]+$/u, '').replace(/\s+/g, ' ').trim();

function countSyllables(word) {
  const letters = word.normalize('NFC').toLowerCase(); // an accented final "e" is not silent
  if (!/\p{L}/u.test(letters)) return 1;
  let count = (letters.normalize('NFD').replace(/\p{M}/gu, '').match(/[aeiouy]+/g) ?? []).length;
  if (/[^aeiouy]e$/.test(letters) && !letters.endsWith('le')) count--;
  else if (/[^aeiouy]es$/.test(letters) && !/(?:[sxzcg]|[cs]h|[^aeiouyl]l)es$/.test(letters)) count--;
  else if (/[^aeiouytd]ed$/.test(letters) && !/[^aeiouyl]led$/.test(letters)) count--;
  return Math.max(count, 1);
}

/** `text` is the file; `prose` has everything hidden. `visible` still has code, images and URLs, which decide what follows a sentence. */
function countSentences(text, prose, visible, start, end) {
  let count = 0;
  let from = start;
  for (const m of prose.slice(start, end).matchAll(/[.!?]+["'”’»)\]}*_]*/g)) {
    const at = start + m.index;
    const after = at + m[0].length;
    if (prose.slice(after, end).trim()) {
      if (m[0][0] === '.' && /\s/.test(text[at - 1] ?? '')) continue; // a separator between links
      if (/^\.(?![.!?])/.test(m[0]) && ABBREVIATION.test(prose.slice(start, at + 1))) continue;
      if (!/^\s+(?!\p{Ll}|\s)/u.test(visible.slice(after, end))) continue;
    }
    if (/[\p{L}\p{N}]/u.test(visible.slice(from, at))) count++;
    from = after;
  }
  return count + (/[\p{L}\p{N}]/u.test(prose.slice(from, end)) ? 1 : 0);
}

/** Checks one text. Pure: the same input always gives the same result. */
export function lint(input, lexicon) {
  const text = input.replace(/^\uFEFF/, '');
  const starts = [...linesOf(text)].map((l) => l.start);
  const lineAt = (position) => {
    let [low, high] = [0, starts.length];
    while (high - low > 1) { const middle = (low + high) >> 1; if (starts[middle] <= position) low = middle; else high = middle; }
    return low + 1;
  };
  const findings = [];
  const report = (position, rule, severity, message) => findings.push({ position, line: lineAt(position), rule, severity, message });

  // Steps 1 to 4
  const scan = parseBlocks(text);
  const { definitions, markers } = scan;
  const { allowed, regions, unclosed } = readExemptions(scan.comments, text.length);
  if (unclosed) report(unclosed.start, 'unclosed-region', 'error', 'This grfp-lint-disable has no grfp-lint-enable after it, so it hides nothing');
  const uncoded = mask(text, [...scan.code, ...scan.comments]);
  const shown = mask(uncoded, regions);
  const codeBlocks = scan.code.filter((c) => c.block && !within(regions, c.start));

  // Step 5
  const hiddenElements = scan.raw.filter((e) => !within(regions, e.start));
  const drawings = elements(mask(shown, hiddenElements), 'svg');
  const page = mask(shown, [...hiddenElements, ...drawings]);
  const targets = new Map();
  for (const { match } of definitions) if (!targets.has(labelKey(match[1]))) targets.set(labelKey(match[1]), unwrap(match[2]));

  const images = [];
  const htmlBlocks = scan.paragraphs.filter((p) => p.html);
  const blockStarts = [...scan.paragraphs, ...scan.headings, ...scan.tables].map((b) => b.start);
  const inOneBlock = ({ start, end, match }) => !/\n[ \t>]*\r?\n/.test(match[0]) && !blockStarts.some((s) => s > start && s < end);
  for (let match, from = 0; (IMAGE.lastIndex = from, match = IMAGE.exec(page)); ) {
    const start = match.index;
    const end = start + match[0].length;
    from = inOneBlock({ start, end, match }) ? end : start + 2;
    if (from !== end || within(htmlBlocks, start)) continue;
    const alt = text.slice(start + 2, start + 2 + match[1].length);
    const inline = match[2] !== undefined;
    const label = labelKey(match[3] || match[1]);
    if (!inline && !targets.has(label)) continue;
    images.push({ start, end, alt, address: inline ? unwrap(match[2]) : targets.get(label) });
  }
  const tags = every(page, TAGS);
  for (const { start, end, match } of tags)
    if (/^<img\b/i.test(match[0])) images.push({ start, end, alt: attribute(match[0], 'alt'), address: attribute(match[0], 'src') });
  images.sort((a, b) => a.start - b.start);
  for (const image of images) if (!image.alt?.trim()) report(image.start, 'empty-alt', 'error', 'This image has no alt text. Describe what it shows');

  const badges = images.filter((i) => isBadge(i.address));
  if (badges.length > 7) report(badges[7].start, 'badge-count', 'warning', `${badges.length} badges. Keep at most 7`);

  const tables = [...htmlTables(tags), ...scan.tables.filter((t) => !within(regions, t.start))];
  const htmlHeadings = [];
  let opener = null;
  for (const tag of tags) {
    if (/^<h[1-6](?![A-Za-z0-9-])/i.test(tag.match[0])) opener ??= tag;
    else if (opener && /^<\/h[1-6](?![A-Za-z0-9-])/i.test(tag.match[0])) {
      htmlHeadings.push({ start: opener.start, end: tag.end, content: opener.end, contentEnd: tag.start });
      opener = null;
    }
  }
  const headings = [
    ...htmlHeadings,
    ...scan.headings.filter((h) => !within(regions, h.start)),
  ];

  // Step 6
  let prose = mask(page, [...images, ...definitions]);
  const linkTargets = [
    ...every(prose, new RegExp(String.raw`(?<=\])${TARGET}`, 'g')),
    ...every(prose, /(?<=\])\[([^[\]]+)\]/g).filter(({ match }) => targets.has(labelKey(match[1]))),
    ...every(prose, /\[\^[^\]\s]+\]:?/g),
  ];
  prose = mask(prose, linkTargets);
  // A masked link, code span or image next to a tilde is not a space there.
  const solid = prose.replace(/ /g, (space, i) => (/\s/.test(text[i]) ? space : '.'));
  const inBlocks = (regex) => [...scan.paragraphs, ...scan.headings, ...scan.tables].flatMap((b) =>
    every(solid.slice(b.start, b.end), regex).map(({ start, end, match }) => ({ start: b.start + start, end: b.start + end, match })));
  // As in a browser: an unclosed <del> or <s> ends with its table cell. Elsewhere a <del> ends with the paragraph or heading
  // around it, and an <s> goes on to the end of the page.
  // shortcut: only cells of Markdown tables, and no other HTML element, end one. Use an HTML parser if that hides real errors.
  const endAround = (blocks, at) => blocks.find((b) => b.start <= at && at < b.end)?.end;
  const cellEnd = (at) => {
    const tableEnd = endAround(scan.tables, at);
    return tableEnd && at + prose.slice(at, tableEnd).search(/(?<!\\)\||\n|$/);
  };
  const struck = [
    ...inBlocks(STRUCK_TWICE),
    ...inBlocks(STRUCK_ONCE),
    ...elements(prose, 'del', (at) => cellEnd(at) ?? endAround([...scan.paragraphs, ...headings], at) ?? prose.length),
    ...elements(prose, 's', (at) => cellEnd(at) ?? prose.length),
  ];
  prose = mask(prose, struck);
  const headingSource = mask(text, [...scan.comments, ...regions, ...struck]);
  for (const { start, content, contentEnd } of headings) {
    const title = headingText(headingSource.slice(content, contentEnd));
    if (/^(?:the )?(?:problem|solution)$/i.test(title)) report(start, 'problem-solution-heading', 'error', `"${title}" as a heading says nothing. Name what the section shows`);
  }
  prose = mask(prose, every(prose, /<(?:[a-z][a-z0-9+.-]*:[^\s<>]*|[^\s<>@]+@[^\s<>]+)>/gi));
  const proseTags = every(prose, TAGS);
  prose = mask(prose, proseTags);
  prose = mask(prose, every(prose, /(?<![A-Za-z0-9])(?:[a-z][a-z0-9+.-]{0,30}:\/\/|www\.)[^\s<>|]*[^\s<>|?!.,:;*_~'")\]]/gi));
  prose = mask(prose, every(prose, /(?<![A-Za-z0-9])[A-Za-z0-9][A-Za-z0-9._+-]*@[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]*[A-Za-z0-9])+(?::[^\s<>|]*[^\s<>|?!.,:;*_~'")\]])?/g));
  prose = mask(prose, every(prose, EMOJI));

  for (const { word, forms, replacements } of lexicon) {
    if (forms.some((f) => allowed.includes(formKey(f))) || allowed.includes(formKey(word))) continue;
    const pattern = [...forms].sort((a, b) => b.length - a.length)
      .map((f) => f.replace(/-/g, String.raw`(?:[-‐‑]|[ \t]+(?:\r?\n[ \t>]*)?|\r?\n[ \t>]*)`)).join('|');
    for (const { start, end, match } of every(prose, new RegExp(`(?<![A-Za-z])(?:${pattern})(?![A-Za-z])`, 'gi'))) {
      // Hidden text between two words is no space, unless it is only a tag.
      if (text.slice(start, end).replace(TAGS, ' ').replace(/[\s>]+/g, ' ') !== match[0].replace(/[\s>]+/g, ' ')) continue;
      report(start, 'banned-word', 'error', `"${match[0].replace(/[\s>]+/g, ' ')}" is a form of the banned word "${word}". Instead: ${replacements.join(', ')}`);
    }
  }
  for (const { start } of every(prose, /—|&mdash;|&#0*8212;|&#x0*2014;/gi)) report(start, 'em-dash', 'error', 'Em dash. Use a hyphen, a colon or a new sentence');

  // Paragraphs
  prose = mask(prose, every(prose, /&(?:[a-z][a-z0-9]*|#\d+|#x[0-9a-f]+);/gi));
  const ownLine = ({ start }) => !mask(text, markers).slice(text.lastIndexOf('\n', start - 1) + 1, start).trim();
  const breaks = [
    ...codeBlocks, ...scan.comments.filter((c) => c.block), ...regions.filter(ownLine), ...hiddenElements, ...drawings, ...definitions, ...headings,
    ...tables, ...[...tags, ...proseTags].filter(({ match }) => BLOCK_TAG.test(match[0])), ...every(prose, /\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/gi),
  ];
  const body = mask(prose, markers);
  const blocks = mask(body, breaks, true);
  const visible = mask(text, [...markers, ...linkTargets, ...struck, ...tags, ...proseTags, ...scan.comments, ...regions, ...every(text, /(?<!\\)\\(?=\r?\n)/g)]);
  const lead = mask(visible, breaks);
  let [words, sentences, syllables] = [0, 0, 0];
  for (const { start, end } of scan.paragraphs) {
    let at = start;
    for (const piece of blocks.slice(start, end).split('\0')) {
      const pieceEnd = at + piece.length;
      const found = piece.match(WORD);
      if (found) {
        const count = countSentences(text, blocks, visible, at, pieceEnd);
        words += found.length;
        sentences += count;
        for (const word of found) syllables += countSyllables(word);
        if (count > 4) report(at + lead.slice(at, pieceEnd).search(/\S/), 'long-paragraph', 'warning', `${count} sentences. Keep at most 4 in a paragraph`);
      }
      at = pieceEnd + 1;
    }
  }

  // Step 7
  const visuals = [...codeBlocks, ...tables, ...drawings, ...images.filter((i) => !isBadge(i.address))].map((v) => v.end).sort((a, b) => a - b);
  let since = 0;
  let next = 0;
  for (const { start } of every(mask(body, tables), WORD)) {
    while (next < visuals.length && visuals[next] <= start) { since = 0; next++; }
    if (++since === 601) report(start, 'visual-gap', 'warning', 'More than 600 words since the last visual. Add a code block, table, diagram or image');
  }

  const grade = words ? (0.39 * words) / sentences + (11.8 * syllables) / words - 15.59 : null;
  if (grade > 12) report(0, 'reading-grade', 'warning', `Reading grade ${grade.toFixed(2)}. Keep it at 12 or below, with shorter sentences and words`);

  findings.sort((a, b) => a.line - b.line || (a.rule < b.rule ? -1 : a.rule > b.rule ? 1 : a.position - b.position));
  const errors = findings.filter((f) => f.severity === 'error').length;
  return {
    findings: findings.map(({ line, rule, severity, message }) => ({ line, rule, severity, message })),
    summary: { errors, warnings: findings.length - errors, badges: badges.length, grade: grade === null ? null : Math.round(grade * 10) / 10 },
  };
}

const readLexicon = () => JSON.parse(readFileSync(LEXICON, 'utf8'));
const plural = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;
const format = (file, findings) => findings.map((f) => `${file}:${f.line} ${f.severity} ${f.rule} ${f.message}\n`).join('');

/** The root README, under the name it has on disk. */
function rootReadme(root) {
  const names = readdirSync(root);
  return names.includes('README.md') ? 'README.md' : names.find((n) => n.toLowerCase() === 'readme.md') ?? 'README.md';
}

function hookOutput(event, env) {
  const { cwd, tool_input: { file_path: path } } = JSON.parse(event);
  const root = realpathSync.native(env.CLAUDE_PROJECT_DIR || cwd);
  const file = join(realpathSync.native(dirname(path)), basename(path));
  const same = (name) => { try { return realpathSync.native(join(root, name)) === realpathSync.native(file); } catch { return false; } };
  if (!same('.grfp/README.draft.md')) {
    if (!same(rootReadme(root))) return '';
    const record = readFileSync(join(root, '.grfp/5-record.md'), 'utf8').match(/^---\r?\n([^]*?)\r?\n---/)?.[1] ?? '';
    if (!/^status:[ \t]*(["']?)draft\1[ \t]*\r?$/m.test(record)) return '';
  }
  const { findings, summary } = lint(readFileSync(file, 'utf8'), readLexicon());
  if (!findings.length) return '';
  const list = format(basename(file), findings);
  return JSON.stringify(summary.errors
    ? { decision: 'block', reason: list }
    : { hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: list } });
}

/** Everything except process I/O, so that tests can pass another Node.js version. */
export function run({ args, version = process.versions.node, env = process.env, readStdin = () => readFileSync(0, 'utf8') }) {
  const hook = args[0] === '--hook';
  const tooOld = Number.parseInt(version, 10) < 20;
  if (hook) {
    let stdout = '';
    try { if (!tooOld) stdout = hookOutput(readStdin(), env); } catch { /* the hook must never disturb an edit */ }
    return { code: 0, stdout, stderr: '' };
  }
  const fail = (message) => ({ code: 2, stdout: '', stderr: `grfp-lint: ${message}\n` });
  if (tooOld) return fail(`needs Node.js 20 or later, but this is ${version}`);
  const json = args.includes('--json');
  const [file, ...extra] = args.filter((a) => a !== '--json');
  if (!file || extra.length || file.startsWith('-')) return fail('usage: node grfp-lint.mjs <file> [--json]');
  try {
    const { findings, summary } = lint(readFileSync(file, 'utf8'), readLexicon());
    const stdout = json
      ? `${JSON.stringify({ file, findings, summary }, null, 2)}\n`
      : `${format(file, findings)}${plural(summary.errors, 'error')}, ${plural(summary.warnings, 'warning')}, grade ${summary.grade?.toFixed(1) ?? 'none'}\n`;
    return { code: summary.errors ? 1 : 0, stdout, stderr: '' };
  } catch (error) {
    return fail(error.message);
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { code, stdout, stderr } = run({ args: process.argv.slice(2) });
  process.stdout.write(stdout);
  process.stderr.write(stderr);
  process.exitCode = code;
}
