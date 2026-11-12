// Tiny JSX/JS highlighter for docs snippets — no dependency. Returns an array of spans.

const TOKEN = /(\/\/.*|\{\/\*.*?\*\/\}|'[^']*'|"[^"]*"|`[^`]*`|<\/?[A-Za-z][\w.]*|\/?>|\b(?:import|from|export|function|return|const|let|npm|install)\b|\b[a-zA-Z]+(?==)|\b\d+(?:\.\d+)?\b|\b(?:true|false)\b)/g;

function colorFor(t) {
  if (t.startsWith('//') || t.startsWith('{/*')) return 'text-zinc-500';
  if (/^['"`]/.test(t)) return 'text-emerald-300';
  if (/^<\/?[A-Z]/.test(t)) return 'text-sky-300';
  if (/^<\/?[a-z]/.test(t) || /^\/?>$/.test(t)) return 'text-zinc-400';
  if (/^(import|from|export|function|return|const|let|npm|install)$/.test(t)) return 'text-fuchsia-300';
  if (/^(true|false|\d)/.test(t)) return 'text-amber-300';
  return 'text-violet-300';
}

export function highlight(code) {
  const out = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    out.push(
      <span key={m.index} className={colorFor(m[0])}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}
