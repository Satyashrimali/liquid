/* Pure helpers behind GlassTable / useTableState. */

/** Read a cell value: `accessor` function, a dot path ('user.name'), or the column key. */
export function getCellValue(row, column) {
  if (typeof column.accessor === 'function') return column.accessor(row);
  const path = column.accessor ?? column.key;
  if (typeof path !== 'string') return undefined;
  return path.split('.').reduce((obj, k) => (obj == null ? obj : obj[k]), row);
}

/** Stable key for a row: a property name, a function, or the index as a last resort. */
export function getRowKey(row, index, rowKey) {
  if (typeof rowKey === 'function') return rowKey(row, index);
  return row?.[rowKey] ?? index;
}

/** Sensible default ordering for numbers, dates, booleans and strings (natural, case-insensitive). Empty values go last. */
export function compareValues(a, b) {
  const aEmpty = a == null || a === '';
  const bEmpty = b == null || b === '';
  if (aEmpty || bEmpty) return aEmpty === bEmpty ? 0 : aEmpty ? 1 : -1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === 'boolean' && typeof b === 'boolean') return a === b ? 0 : a ? -1 : 1;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

/** Text a column contributes to the global search. */
function searchText(row, column) {
  if (typeof column.searchValue === 'function') return String(column.searchValue(row) ?? '');
  const v = getCellValue(row, column);
  if (v == null) return '';
  if (v instanceof Date) return v.toLocaleDateString();
  return typeof v === 'object' ? '' : String(v);
}

/** Default global filter: any searchable column contains the query (case-insensitive). */
export function matchesQuery(row, columns, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return columns.some((c) => c.searchable !== false && searchText(row, c).toLowerCase().includes(q));
}

/** Page numbers to show, with 'gap' for "…": e.g. [1, 'gap', 4, 5, 6, 'gap', 12]. */
export function pageWindow(page, pageCount, siblings = 1) {
  const pages = [];
  for (let p = 1; p <= pageCount; p++) {
    if (p === 1 || p === pageCount || Math.abs(p - page) <= siblings) pages.push(p);
    else if (pages[pages.length - 1] !== 'gap') pages.push('gap');
  }
  return pages;
}
