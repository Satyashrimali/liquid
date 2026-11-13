/*
 * A small regex tokenizer for code blocks, so replies get colour without a
 * syntax-highlighting dependency. Good enough for chat: comments, strings,
 * keywords, numbers, functions, types, tags, properties. For full accuracy,
 * pass your own `highlight` function (Shiki, Prism…) to GlassCodeBlock.
 *
 * Token types: comment, string, keyword, number, function, type, constant,
 * property, tag, attr, variable, operator, punctuation, text.
 */

const words = (list) => new RegExp(`\\b(?:${list.split(' ').join('|')})\\b`, 'y');

const JS_KW =
  'abstract as async await break case catch class const continue debugger declare default delete do else enum export extends finally for from function get if implements import in instanceof interface let new of private protected public readonly return satisfies set static super switch this throw try type typeof var void while with yield';
const PY_KW =
  'and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case self';
const GO_KW = 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var';
const RUST_KW = 'as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait type unsafe use where while';
const C_KW =
  'auto break case char const continue default do double else enum extern float for goto if inline int long register return short signed sizeof static struct switch typedef union unsigned void volatile while class public private protected virtual namespace using template typename new delete this throw try catch bool true false nullptr std include define';
const JAVA_KW =
  'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws transient try void volatile while var record fun val when object override suspend data sealed open internal';
const SH_KW = 'if then else elif fi for while until do done case esac in function return export local readonly echo cd sudo set unset source alias exit';
const SQL_KW =
  'select from where and or not insert into values update set delete create table alter drop index primary key foreign references join left right inner outer full on group by order having limit offset as distinct union all case when then else end null is in like between exists returning with count sum avg min max';

const NUM = [/(?:0x[\da-fA-F_]+|0b[01_]+|(?:\d[\d_]*\.?\d*|\.\d+)(?:e[+-]?\d+)?)n?\b/y, 'number'];
const DQ = [/"(?:\\.|[^"\\\n])*"?/y, 'string'];
const SQ = [/'(?:\\.|[^'\\\n])*'?/y, 'string'];
const BT = [/`(?:\\.|[^`\\])*`?/y, 'string'];
const SLASH_COMMENT = [/\/\/[^\n]*/y, 'comment'];
const BLOCK_COMMENT = [/\/\*[\s\S]*?(?:\*\/|$)/y, 'comment'];
const HASH_COMMENT = [/#[^\n]*/y, 'comment'];
const FUNC = [/[A-Za-z_$][\w$]*(?=\s*\()/y, 'function'];
const TYPE = [/[A-Z][\w$]*/y, 'type'];
const CONST = [/\b(?:true|false|null|undefined|NaN|Infinity|None|True|False|nil)\b/y, 'constant'];
const IDENT = [/[A-Za-z_$][\w$]*/y, 'text'];
const OP = [/[=+\-*/%!<>&|^~?:]+/y, 'operator'];
const PUNCT = [/[{}()[\];,.]/y, 'punctuation'];
const SPACE = [/\s+/y, 'text'];

const C_LIKE = (kw, extra = []) => [SLASH_COMMENT, BLOCK_COMMENT, ...extra, DQ, SQ, BT, CONST, [words(kw), 'keyword'], NUM, FUNC, TYPE, IDENT, OP, PUNCT];

const LANGS = {
  js: C_LIKE(JS_KW),
  python: [[/(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$))/y, 'string'], HASH_COMMENT, [/@[\w.]+/y, 'function'], [/[rbfu]{0,2}"(?:\\.|[^"\\\n])*"?/y, 'string'], [/[rbfu]{0,2}'(?:\\.|[^'\\\n])*'?/y, 'string'], CONST, [words(PY_KW), 'keyword'], NUM, FUNC, TYPE, IDENT, OP, PUNCT],
  go: C_LIKE(GO_KW),
  rust: C_LIKE(RUST_KW, [[/[a-z_]+!/y, 'function'], [/'[a-z_]+\b(?!')/y, 'type']]),
  c: C_LIKE(C_KW, [[/#\s*\w+/y, 'keyword']]),
  java: C_LIKE(JAVA_KW, [[/@\w+/y, 'function']]),
  bash: [HASH_COMMENT, DQ, SQ, [/\$\{[^}]*\}|\$[\w@#?*!$-]+/y, 'variable'], [words(SH_KW), 'keyword'], [/(?<=^|\s)--?[\w-]+/y, 'attr'], NUM, IDENT, [/[|&;<>()]+/y, 'operator'], PUNCT],
  json: [[/"(?:\\.|[^"\\\n])*"(?=\s*:)/y, 'property'], DQ, CONST, NUM, PUNCT, OP],
  css: [BLOCK_COMMENT, DQ, SQ, [/@[\w-]+/y, 'keyword'], [/#[\da-fA-F]{3,8}\b/y, 'number'], [/-?[\w-]+(?=\s*:(?!:))/y, 'property'], [/(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|s|ms|deg|fr)?/y, 'number'], [/[.#][\w-]+/y, 'type'], [/[\w-]+(?=\()/y, 'function'], IDENT, PUNCT, OP],
  html: [[/<!--[\s\S]*?(?:-->|$)/y, 'comment'], [/<\/?[\w:-]+/y, 'tag'], [/\/?>/y, 'tag'], [/[\w:-]+(?==)/y, 'attr'], DQ, SQ, [/[^<"'=\s>]+/y, 'text'], SPACE, [/=/y, 'operator']],
  sql: [[/--[^\n]*/y, 'comment'], BLOCK_COMMENT, SQ, DQ, [new RegExp(`\\b(?:${SQL_KW.split(' ').join('|')})\\b`, 'iy'), 'keyword'], NUM, FUNC, IDENT, OP, PUNCT],
  yaml: [HASH_COMMENT, [/[\w-]+(?=\s*:)/y, 'property'], DQ, SQ, CONST, NUM, IDENT, PUNCT, OP],
  diff: [[/^\+[^\n]*/my, 'string'], [/^-[^\n]*/my, 'keyword'], [/^@@[^\n]*/my, 'function'], [/[^\n]+/y, 'text']],
};

const ALIASES = {
  javascript: 'js', jsx: 'js', ts: 'js', tsx: 'js', typescript: 'js', mjs: 'js', cjs: 'js', node: 'js',
  py: 'python', python3: 'python', golang: 'go', rs: 'rust', 'c++': 'c', cpp: 'c', cc: 'c', h: 'c', hpp: 'c', cs: 'c', csharp: 'c', objc: 'c', swift: 'c',
  kotlin: 'java', kt: 'java', scala: 'java', php: 'java', dart: 'java',
  sh: 'bash', shell: 'bash', zsh: 'bash', console: 'bash', terminal: 'bash', powershell: 'bash', ps1: 'bash',
  jsonc: 'json', json5: 'json', scss: 'css', sass: 'css', less: 'css',
  xml: 'html', svg: 'html', vue: 'html', svelte: 'html', markup: 'html',
  postgres: 'sql', postgresql: 'sql', mysql: 'sql', sqlite: 'sql', yml: 'yaml', toml: 'yaml', ini: 'yaml', patch: 'diff',
};

/** Normalised language id for a fence label ("TypeScript" → 'js'), or null when unknown. */
export function languageOf(lang) {
  const l = String(lang ?? '').toLowerCase();
  if (LANGS[l]) return l;
  return ALIASES[l] ?? null;
}

/**
 * Split code into coloured tokens.
 * @param {string} code
 * @param {string} [lang] fence label, e.g. 'tsx', 'python', 'bash'
 * @returns {{ type: string, text: string }[]}
 */
export function tokenize(code, lang) {
  const rules = LANGS[languageOf(lang)];
  if (!rules) return [{ type: 'text', text: code }];
  const out = [];
  let i = 0;
  const push = (type, text) => {
    const last = out[out.length - 1];
    if (last && last.type === type) last.text += text;
    else out.push({ type, text });
  };
  while (i < code.length) {
    let matched = false;
    for (const [re, type] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) {
        push(type, m[0]);
        i += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      push('text', code[i]);
      i++;
    }
  }
  return out;
}
