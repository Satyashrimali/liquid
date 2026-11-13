/*
 * A small Markdown parser for chat replies (CommonMark / GFM subset), with no
 * dependencies. It returns a plain tree that GlassMarkdown renders as React
 * elements, so raw HTML is never injected. Tolerant of half-written input, so it
 * works while a reply is still streaming in (an unclosed ``` fence is still a code block).
 *
 * Blocks: headings, paragraphs, fenced code, block quotes, ordered / unordered /
 * task lists (nested), GFM tables, horizontal rules.
 * Inline: **bold**, *italic*, ~~strike~~, `code`, [links](url), <autolinks>, bare URLs,
 * backslash escapes, hard line breaks (two spaces or \ at the end of a line).
 */

const FENCE = /^ {0,3}(`{3,}|~{3,})\s*([^\s`]*)[^`]*$/;
const HEADING = /^ {0,3}(#{1,6})(?:\s+(.*?))?\s*#*\s*$/;
const HR = /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/;
const QUOTE = /^ {0,3}>\s?(.*)$/;
const LIST = /^(\s*)([-*+]|\d{1,9}[.)])(\s+|$)(.*)$/;
const TABLE_SEP = /^\s*\|?\s*:?-{1,}:?\s*(\|\s*:?-{1,}:?\s*)*\|?\s*$/;

const indentOf = (s) => s.match(/^\s*/)[0].replace(/\t/g, '    ').length;
const isBlank = (s) => !s || /^\s*$/.test(s);

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  let inCode = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') {
      cur += '|';
      i++;
    } else if (c === '`') {
      inCode = !inCode;
      cur += c;
    } else if (c === '|' && !inCode) {
      cells.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  cells.push(cur.trim());
  return cells;
}

/** True when `line` starts a block other than a paragraph (so a paragraph stops before it). */
function startsBlock(line, next) {
  return (
    FENCE.test(line) ||
    HEADING.test(line) ||
    HR.test(line) ||
    QUOTE.test(line) ||
    (LIST.test(line) && !/^\s*\d/.test(line)) || // "1990. was a year" inside a paragraph stays text
    /^\s*1[.)]\s/.test(line) ||
    (line.includes('|') && next != null && TABLE_SEP.test(next) && next.includes('-'))
  );
}

/**
 * Parse Markdown into blocks.
 * @param {string} src
 * @returns {object[]} block nodes: { type: 'heading' | 'paragraph' | 'code' | 'quote' | 'list' | 'table' | 'hr', … }
 */
export function parseMarkdown(src = '') {
  const lines = String(src).replace(/\r\n?/g, '\n').split('\n');
  return parseBlocks(lines);
}

function parseBlocks(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      i++;
      continue;
    }

    // Fenced code (an unclosed fence runs to the end: handy while streaming)
    const fence = line.match(FENCE);
    if (fence) {
      const marker = fence[1];
      const indent = indentOf(line);
      const body = [];
      i++;
      let closed = false;
      while (i < lines.length) {
        const l = lines[i];
        if (new RegExp(`^ {0,3}${marker[0] === '`' ? '`' : '~'}{${marker.length},}\\s*$`).test(l)) {
          closed = true;
          i++;
          break;
        }
        body.push(indent ? l.replace(new RegExp(`^ {0,${indent}}`), '') : l);
        i++;
      }
      out.push({ type: 'code', lang: fence[2] || '', text: body.join('\n'), open: !closed });
      continue;
    }

    const heading = line.match(HEADING);
    if (heading) {
      out.push({ type: 'heading', level: heading[1].length, text: heading[2] ?? '' });
      i++;
      continue;
    }

    if (HR.test(line)) {
      out.push({ type: 'hr' });
      i++;
      continue;
    }

    if (QUOTE.test(line)) {
      const body = [];
      while (i < lines.length && !isBlank(lines[i])) {
        const q = lines[i].match(QUOTE);
        body.push(q ? q[1] : lines[i]); // lazy continuation
        i++;
      }
      out.push({ type: 'quote', children: parseBlocks(body) });
      continue;
    }

    // GFM table: header row, separator row, body rows
    if (line.includes('|') && i + 1 < lines.length && TABLE_SEP.test(lines[i + 1]) && lines[i + 1].includes('-')) {
      const header = splitRow(line);
      const align = splitRow(lines[i + 1]).map((c) => (c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : c.startsWith(':') ? 'left' : null));
      const rows = [];
      i += 2;
      while (i < lines.length && !isBlank(lines[i]) && lines[i].includes('|')) {
        const cells = splitRow(lines[i]);
        rows.push(header.map((_, c) => cells[c] ?? ''));
        i++;
      }
      out.push({ type: 'table', header, align, rows });
      continue;
    }

    const list = line.match(LIST);
    if (list) {
      const [block, next] = parseList(lines, i);
      out.push(block);
      i = next;
      continue;
    }

    // Paragraph
    const para = [line];
    i++;
    while (i < lines.length && !isBlank(lines[i]) && !startsBlock(lines[i], lines[i + 1])) {
      para.push(lines[i]);
      i++;
    }
    out.push({ type: 'paragraph', text: para.join('\n') });
  }
  return out;
}

function parseList(lines, start) {
  const first = lines[start].match(LIST);
  const baseIndent = indentOf(first[1]);
  const ordered = /\d/.test(first[2]);
  const startNum = ordered ? parseInt(first[2], 10) : undefined;
  const items = [];
  let loose = false;
  let i = start;

  while (i < lines.length) {
    const m = lines[i].match(LIST);
    if (!m || indentOf(m[1]) !== baseIndent || /\d/.test(m[2]) !== ordered) break;
    const contentIndent = baseIndent + m[2].length + Math.max(1, Math.min(m[3].length || 1, 4));
    const body = [m[4]];
    i++;
    let sawBlank = false;
    while (i < lines.length) {
      const l = lines[i];
      if (isBlank(l)) {
        // a blank line continues the item only if the next line is indented into it
        const n = lines[i + 1];
        if (n != null && !isBlank(n) && indentOf(n) >= contentIndent) {
          body.push('');
          sawBlank = true;
          i++;
          continue;
        }
        const nm = n?.match(LIST);
        // a blank line between items of the same list makes it loose (another list type after it doesn't)
        if (nm && indentOf(nm[1]) === baseIndent && /\d/.test(nm[2]) === ordered) loose = true;
        break;
      }
      const ind = indentOf(l);
      if (ind >= contentIndent) {
        body.push(l.slice(Math.min(contentIndent, l.length - l.trimStart().length)));
        i++;
        continue;
      }
      const lm = l.match(LIST);
      if (lm && indentOf(lm[1]) <= baseIndent) break; // next item (or an outer list)
      if (lm && indentOf(lm[1]) > baseIndent) {
        // nested list indented less than the content: still belongs to this item
        body.push(l.slice(baseIndent + 1));
        i++;
        continue;
      }
      if (startsBlock(l, lines[i + 1]) || sawBlank) break;
      body.push(l.trim()); // lazy continuation of the paragraph
      i++;
    }
    if (body.length > 1 && body.slice(0, -1).includes('')) loose = true;

    let task;
    const t = body[0].match(/^\[( |x|X)\]\s+(.*)$/);
    if (t) {
      task = t[1] !== ' ';
      body[0] = t[2];
    }
    items.push({ checked: task, children: parseBlocks(body) });
  }

  return [{ type: 'list', ordered, start: startNum, loose, items }, i];
}

/* ---------------- Inline ---------------- */

const SAFE_URL = /^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i;
/** Only http(s), mailto, tel and relative links survive; anything else (javascript:, data:) becomes plain text. */
export const safeUrl = (url) => {
  const u = String(url).trim();
  return SAFE_URL.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : null;
};

const BARE_URL = /^(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"*_~])/;

/**
 * Parse inline Markdown into nodes:
 * { type: 'text', text } | { type: 'strong' | 'em' | 'del', children } | { type: 'code', text } |
 * { type: 'link', href, title?, children } | { type: 'br' }
 * @param {string} text
 */
export function parseInline(text = '') {
  const nodes = [];
  let buf = '';
  const flush = () => {
    if (buf) nodes.push({ type: 'text', text: buf });
    buf = '';
  };
  let i = 0;
  const s = text;

  while (i < s.length) {
    const c = s[i];
    const rest = s.slice(i);

    // escapes
    if (c === '\\' && i + 1 < s.length) {
      if (s[i + 1] === '\n') {
        flush();
        nodes.push({ type: 'br' });
        i += 2;
        continue;
      }
      if (/[\\`*_{}[\]()#+\-.!|~<>]/.test(s[i + 1])) {
        buf += s[i + 1];
        i += 2;
        continue;
      }
    }

    // hard break: two+ spaces before a newline
    if (c === '\n') {
      if (/ {2,}$/.test(buf)) {
        buf = buf.replace(/ +$/, '');
        flush();
        nodes.push({ type: 'br' });
      } else buf += '\n';
      i++;
      continue;
    }

    // code span
    if (c === '`') {
      const ticks = rest.match(/^`+/)[0];
      const end = s.indexOf(ticks, i + ticks.length);
      if (end !== -1) {
        flush();
        let code = s.slice(i + ticks.length, end).replace(/\n/g, ' ');
        if (/^ .* $/.test(code)) code = code.slice(1, -1);
        nodes.push({ type: 'code', text: code });
        i = end + ticks.length;
        continue;
      }
    }

    // autolink <https://…>
    if (c === '<') {
      const m = rest.match(/^<((?:https?:\/\/|mailto:)[^\s>]+)>/i);
      if (m) {
        flush();
        nodes.push({ type: 'link', href: m[1], children: [{ type: 'text', text: m[1].replace(/^mailto:/i, '') }] });
        i += m[0].length;
        continue;
      }
    }

    // [text](url "title")
    if (c === '[') {
      const close = findClosingBracket(s, i);
      if (close !== -1 && s[close + 1] === '(') {
        const m = s.slice(close + 1).match(/^\(\s*<?([^\s)>]*)>?(?:\s+"([^"]*)")?\s*\)/);
        if (m) {
          const href = safeUrl(m[1]);
          flush();
          const children = parseInline(s.slice(i + 1, close));
          if (href != null) nodes.push({ type: 'link', href, title: m[2], children });
          else nodes.push(...children);
          i = close + 1 + m[0].length;
          continue;
        }
      }
    }

    // bare URL (only at a word start)
    if ((c === 'h' || c === 'H') && (i === 0 || /[\s(]/.test(s[i - 1]))) {
      const m = rest.match(BARE_URL);
      if (m) {
        flush();
        nodes.push({ type: 'link', href: m[1], children: [{ type: 'text', text: m[1] }] });
        i += m[1].length;
        continue;
      }
    }

    // ~~strike~~
    if (c === '~' && s[i + 1] === '~') {
      const end = s.indexOf('~~', i + 2);
      if (end > i + 2) {
        flush();
        nodes.push({ type: 'del', children: parseInline(s.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }

    // **strong** / __strong__ / *em* / _em_
    if (c === '*' || c === '_') {
      const run = rest.match(c === '*' ? /^\*+/ : /^_+/)[0];
      const prev = s[i - 1];
      const next = s[i + run.length];
      const leftFlanking = next != null && !/\s/.test(next);
      // underscores inside words (snake_case) are not emphasis
      const wordUnderscore = c === '_' && prev != null && /[A-Za-z0-9]/.test(prev);
      if (leftFlanking && !wordUnderscore) {
        const size = run.length >= 3 ? 3 : run.length;
        const end = findCloser(s, i + size, c, size);
        if (end !== -1) {
          flush();
          const inner = parseInline(s.slice(i + size, end));
          const node =
            size === 3
              ? { type: 'strong', children: [{ type: 'em', children: inner }] }
              : { type: size === 2 ? 'strong' : 'em', children: inner };
          nodes.push(node);
          i = end + size;
          continue;
        }
      }
      buf += run;
      i += run.length;
      continue;
    }

    buf += c;
    i++;
  }
  flush();
  return nodes;
}

function findClosingBracket(s, open) {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '\\') {
      i++;
      continue;
    }
    if (s[i] === '`') {
      const ticks = s.slice(i).match(/^`+/)[0];
      const end = s.indexOf(ticks, i + ticks.length);
      if (end !== -1) i = end + ticks.length - 1;
      continue;
    }
    if (s[i] === '[') depth++;
    else if (s[i] === ']' && --depth === 0) return i;
  }
  return -1;
}

/** Index of the closing emphasis run (`size` × `ch`), skipping code spans; -1 if none. */
function findCloser(s, from, ch, size) {
  for (let i = from; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') {
      i++;
      continue;
    }
    if (c === '`') {
      const ticks = s.slice(i).match(/^`+/)[0];
      const end = s.indexOf(ticks, i + ticks.length);
      if (end !== -1) {
        i = end + ticks.length - 1;
        continue;
      }
    }
    if (c !== ch) continue;
    const run = s.slice(i).match(ch === '*' ? /^\*+/ : /^_+/)[0];
    const prev = s[i - 1];
    const after = s[i + run.length];
    const rightFlanking = prev != null && !/\s/.test(prev);
    const wordUnderscore = ch === '_' && after != null && /[A-Za-z0-9]/.test(after);
    if (rightFlanking && !wordUnderscore && run.length >= size) {
      // for a single * / _, skip a ** run (it belongs to nested strong) unless it's longer
      if (size === 1 && run.length === 2) {
        i += 1;
        continue;
      }
      return i + (run.length - size); // close with the last `size` markers of the run
    }
    i += run.length - 1;
  }
  return -1;
}

/** Plain text of a Markdown string (for copy buttons, previews, titles). */
export function markdownToText(src = '') {
  const inline = (nodes) =>
    nodes.map((n) => (n.type === 'text' || n.type === 'code' ? n.text : n.type === 'br' ? '\n' : n.children ? inline(n.children) : '')).join('');
  const block = (b) => {
    switch (b.type) {
      case 'heading':
      case 'paragraph':
        return inline(parseInline(b.text));
      case 'code':
        return b.text;
      case 'quote':
        return b.children.map(block).join('\n\n');
      case 'list':
        return b.items.map((it, k) => `${b.ordered ? `${(b.start ?? 1) + k}.` : '•'} ${it.children.map(block).join('\n')}`).join('\n');
      case 'table':
        return [b.header, ...b.rows].map((r) => r.map((c) => inline(parseInline(c))).join('\t')).join('\n');
      default:
        return '';
    }
  };
  return parseMarkdown(src).map(block).join('\n\n');
}
