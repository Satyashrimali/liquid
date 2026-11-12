import { useMemo } from 'react';
import { compareValues, getCellValue, getRowKey, matchesQuery } from '../lib/table.js';
import { useControllable } from './useControllable.js';

/**
 * All the logic behind GlassTable — sorting, search, pagination, selection and
 * expansion — without any markup. Use it directly to build a fully custom table.
 * Every piece of state can be controlled (`sort` + `onSortChange`) or left alone (`defaultSort`).
 *
 * @param {object} options
 * @param {object[]} options.data
 * @param {object[]} options.columns  see GlassTable for the column shape
 * @param {string | ((row, index) => string|number)} [options.rowKey='id']
 * @param {{ key: string, direction: 'asc'|'desc' } | null} [options.sort]
 * @param {{ key: string, direction: 'asc'|'desc' } | null} [options.defaultSort=null]
 * @param {(sort) => void} [options.onSortChange]
 * @param {boolean} [options.manualSorting]  you sort `data` yourself (e.g. on the server)
 * @param {string} [options.search]
 * @param {string} [options.defaultSearch='']
 * @param {(search: string) => void} [options.onSearchChange]
 * @param {(row, search: string) => boolean} [options.filterFn]  replaces the default search
 * @param {boolean} [options.manualFiltering]
 * @param {number} [options.pageSize=0]  0 = no pagination
 * @param {number} [options.page]  1-based
 * @param {number} [options.defaultPage=1]
 * @param {(page: number) => void} [options.onPageChange]
 * @param {boolean} [options.manualPagination]  `data` is already one page; pass `totalRows`
 * @param {number} [options.totalRows]
 * @param {'none'|'single'|'multiple'} [options.selectionMode='none']
 * @param {Array<string|number>} [options.selected]
 * @param {Array<string|number>} [options.defaultSelected=[]]
 * @param {(keys: Array<string|number>) => void} [options.onSelectionChange]
 * @param {(row) => boolean} [options.isRowSelectable]
 * @param {Array<string|number>} [options.expanded]
 * @param {Array<string|number>} [options.defaultExpanded=[]]
 * @param {(keys: Array<string|number>) => void} [options.onExpandedChange]
 * @param {boolean} [options.singleExpand]  only one row open at a time
 */
export function useTableState({
  data = [],
  columns = [],
  rowKey = 'id',
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  manualSorting = false,
  search: searchProp,
  defaultSearch = '',
  onSearchChange,
  filterFn,
  manualFiltering = false,
  pageSize = 0,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  manualPagination = false,
  totalRows,
  selectionMode = 'none',
  selected: selectedProp,
  defaultSelected = [],
  onSelectionChange,
  isRowSelectable,
  expanded: expandedProp,
  defaultExpanded = [],
  onExpandedChange,
  singleExpand = false,
} = {}) {
  const [sort, setSort] = useControllable(sortProp, defaultSort, onSortChange);
  const [search, setSearchValue] = useControllable(searchProp, defaultSearch, onSearchChange);
  const [page, setPageValue] = useControllable(pageProp, defaultPage, onPageChange);
  const [selected, setSelected] = useControllable(selectedProp, defaultSelected, onSelectionChange);
  const [expanded, setExpanded] = useControllable(expandedProp, defaultExpanded, onExpandedChange);

  const visibleColumns = useMemo(() => columns.filter((c) => !c.hidden), [columns]);

  // { row, index, key } keeps the original index for stable sorting and callbacks.
  const entries = useMemo(() => data.map((row, index) => ({ row, index, key: getRowKey(row, index, rowKey) })), [data, rowKey]);

  const filtered = useMemo(() => {
    if (manualFiltering || !search?.trim()) return entries;
    return entries.filter(({ row }) => (filterFn ? filterFn(row, search) : matchesQuery(row, visibleColumns, search)));
  }, [entries, search, filterFn, manualFiltering, visibleColumns]);

  const sorted = useMemo(() => {
    if (manualSorting || !sort) return filtered;
    const column = columns.find((c) => c.key === sort.key);
    if (!column) return filtered;
    const dir = sort.direction === 'desc' ? -1 : 1;
    return [...filtered].sort((a, b) => {
      const r = column.sortFn ? column.sortFn(a.row, b.row) : compareValues(getCellValue(a.row, column), getCellValue(b.row, column));
      return r * dir || a.index - b.index;
    });
  }, [filtered, sort, columns, manualSorting]);

  const total = manualPagination ? (totalRows ?? data.length) : sorted.length;
  const paginated = pageSize > 0;
  const pageCount = paginated ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  const currentPage = Math.min(Math.max(1, page || 1), pageCount);
  const pageEntries = paginated && !manualPagination ? sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sorted;

  const selectedSet = useMemo(() => new Set(selected), [selected]);
  const expandedSet = useMemo(() => new Set(expanded), [expanded]);
  const canSelect = (row) => selectionMode !== 'none' && (!isRowSelectable || isRowSelectable(row));
  const pageKeys = pageEntries.filter((e) => canSelect(e.row)).map((e) => e.key);
  const allPageSelected = pageKeys.length > 0 && pageKeys.every((k) => selectedSet.has(k));
  const somePageSelected = !allPageSelected && pageKeys.some((k) => selectedSet.has(k));

  const setPage = (p) => setPageValue(Math.min(Math.max(1, p), pageCount));

  return {
    /** Rows on the current page: [{ row, index, key }] */
    rows: pageEntries,
    /** All rows after search + sort (every page). */
    filteredRows: sorted,
    visibleColumns,
    total,

    sort,
    setSort,
    /** Cycle a column: ascending → descending → off. */
    toggleSort: (key) =>
      setSort((prev) => (!prev || prev.key !== key ? { key, direction: 'asc' } : prev.direction === 'asc' ? { key, direction: 'desc' } : null)),

    search,
    /** Updating the search jumps back to page 1. */
    setSearch: (value) => {
      setSearchValue(value);
      if (currentPage !== 1) setPageValue(1);
    },

    page: currentPage,
    pageCount,
    pageSize,
    setPage,

    selectionMode,
    selected,
    setSelected,
    selectedRows: entries.filter((e) => selectedSet.has(e.key)).map((e) => e.row),
    isSelected: (key) => selectedSet.has(key),
    canSelect,
    toggleRow: (key) =>
      setSelected((prev) => {
        const has = prev.includes(key);
        if (selectionMode === 'single') return has ? [] : [key];
        return has ? prev.filter((k) => k !== key) : [...prev, key];
      }),
    allPageSelected,
    somePageSelected,
    /** Select or clear every selectable row on the current page. */
    togglePage: () =>
      setSelected((prev) => (allPageSelected ? prev.filter((k) => !pageKeys.includes(k)) : [...new Set([...prev, ...pageKeys])])),
    clearSelection: () => setSelected([]),

    expanded,
    isExpanded: (key) => expandedSet.has(key),
    toggleExpanded: (key) =>
      setExpanded((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : singleExpand ? [key] : [...prev, key])),
  };
}
