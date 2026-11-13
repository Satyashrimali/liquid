/* File helpers for file cards and drop zones. */

/** 2048 → '2 KB', 3500000 → '3.3 MB'. */
export function formatBytes(bytes) {
  if (bytes == null || Number.isNaN(bytes)) return '';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = bytes / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v >= 10 || u === 0 ? Math.round(v) : v.toFixed(1)} ${units[u]}`;
}

const KINDS = {
  image: /\.(png|jpe?g|gif|webp|svg|avif|heic|bmp)$/i,
  pdf: /\.pdf$/i,
  code: /\.(js|jsx|ts|tsx|py|go|rs|java|kt|c|cpp|h|cs|rb|php|swift|sh|sql|html|css|json|ya?ml|toml|xml)$/i,
  sheet: /\.(csv|tsv|xlsx?|numbers|ods)$/i,
  slides: /\.(pptx?|key|odp)$/i,
  archive: /\.(zip|tar|gz|rar|7z)$/i,
  audio: /\.(mp3|wav|m4a|aac|flac|ogg)$/i,
  video: /\.(mp4|mov|webm|mkv|avi)$/i,
  doc: /\.(docx?|txt|md|rtf|odt|pages)$/i,
};

/**
 * What kind of file this is, from its MIME type or name.
 * @returns {'image'|'pdf'|'code'|'sheet'|'slides'|'archive'|'audio'|'video'|'doc'|'file'}
 */
export function fileKind(name = '', type = '') {
  if (type.startsWith('image/')) return 'image';
  if (type === 'application/pdf') return 'pdf';
  if (type.startsWith('audio/')) return 'audio';
  if (type.startsWith('video/')) return 'video';
  for (const [kind, re] of Object.entries(KINDS)) if (re.test(name)) return kind;
  return 'file';
}

/** 'report.final.PDF' → 'PDF'. */
export const fileExtension = (name = '') => (name.includes('.') ? name.split('.').pop().toUpperCase().slice(0, 5) : '');

/** Does a File match an `accept` string like 'image/*,.pdf'? */
export function acceptsFile(file, accept) {
  if (!accept) return true;
  const name = file.name?.toLowerCase() ?? '';
  const type = file.type?.toLowerCase() ?? '';
  return accept
    .split(',')
    .map((a) => a.trim().toLowerCase())
    .some((a) => (a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a));
}
