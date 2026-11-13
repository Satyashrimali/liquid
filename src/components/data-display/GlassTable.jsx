import { forwardRef, Fragment, isValidElement } from 'react';
import { splitGlassProps } from '../../context.js';
import { useTableState } from '../../hooks/useTableState.js';
import { getCellValue } from '../../lib/table.js';
import { cn } from '../../utils';
import { GlassCheckbox } from '../inputs/GlassCheckbox';
import { GlassSurface } from '../surfaces/GlassSurface';
import { SortIndicator } from './SortIndicator';
import { TablePagination } from './TablePagination';
import { TableSearch } from './TableSearch';

const DENSITY = {
  compact: { cell: 'px-3 py-1.5', head: 'px-3 py-2', edge: 'px-3', text: 'text-[13px]' },
  normal: { cell: 'px-4 py-3', head: 'px-4 py-2.5', edge: 'px-4', text: 'text-sm' },
  comfortable: { cell: 'px-5 py-4', head: 'px-5 py-3', edge: 'px-5', text: 'text-[15px]' },
};
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right' };
const JUSTIFY = { left: 'justify-start', center: 'justify-center', right: 'justify-end flex-row-reverse' };
const SKELETON_WIDTHS = ['72%', '48%', '60%', '38%', '54%', '66%'];

export const TABLE_LABELS = {
  search: 'Search',
  clearSearch: 'Clear search',
  empty: 'No data',
  noResults: (query) => `No results for “${query}”`,
  pagination: 'Pagination',
  previous: 'Previous page',
  next: 'Next page',
  page: (n) => `Page ${n}`,
  range: (from, to, total) => `${from}–${to} of ${total}`,
  selected: (n) => `${n} selected`,
  selectAll: 'Select all rows on this page',
  selectRow: 'Select row',
  expand: 'Show details',
  collapse: 'Hide details',
  loading: 'Loading',
};

const EXPAND_ICON = (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

/** Turn a raw value into something renderable. */
function display(value, column, row) {
  if (column.format) return column.format(value, row);
  if (value == null || value === '') return column.placeholder ?? '—';
  if (isValidElement(value)) return value;
  if (value instanceof Date) return value.toLocaleDateString();
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  return value;
}

const call = (v, ...args) => (typeof v === 'function' ? v(...args) : v);

/**
 * Data table on liquid glass. Give it `columns` and `data`; everything else is optional.
 * Sorting, search, pagination, selection and expansion each work uncontrolled
 * (`defaultX`) or controlled (`x` + `onXChange`), and can be handed to your server (`manualX`).
 *
 * Column shape:
 * {
 *   key: string,                                   // unique; also the default accessor
 *   header?: ReactNode | ({ column, sort }) => ReactNode,
 *   accessor?: string | (row) => any,              // 'user.name' or a function
 *   cell?: (value, row, ctx) => ReactNode,         // ctx: { index, key, selected, expanded, toggleSelected, toggleExpanded }
 *   format?: (value, row) => ReactNode,            // lighter than cell: just formats the value
 *   footer?: ReactNode | (rows) => ReactNode,      // rows = every filtered row (all pages)
 *   align?: 'left' | 'center' | 'right',
 *   width?, minWidth?, maxWidth?: number | string,
 *   sortable?: boolean, sortFn?: (a, b) => number,
 *   searchable?: boolean, searchValue?: (row) => string,
 *   hidden?: boolean, truncate?: boolean, wrap?: boolean, placeholder?: ReactNode,
 *   className?, headerClassName?: string,
 * }
 *
 * @param {object[]} columns
 * @param {object[]} data
 * @param {string | ((row, index) => string|number)} [rowKey='id']
 * @param {boolean} [sortable=false] make every column sortable (a column's own `sortable` wins)
 * @param {boolean} [searchable=false] show a search field in the toolbar
 * @param {number} [pageSize=0] rows per page; 0 shows everything
 * @param {'none'|'single'|'multiple'} [selectionMode='none']
 * @param {(row, ctx) => ReactNode} [renderExpanded] makes rows expandable
 * @param {'compact'|'normal'|'comfortable'} [density='normal']
 * @param {'rows'|'all'|'none'} [dividers='rows']
 * @param {ReactNode | (table) => ReactNode} [toolbar] extra toolbar content (right side)
 * @param {ReactNode | (table) => ReactNode} [footer] footer content (left of the pagination)
 * @param {Partial<typeof TABLE_LABELS>} [labels] every text, for translation
 * @param {{ root?, toolbar?, title?, description?, search?, scroll?, table?, head?, headerRow?, headerCell?, body?, row?, cell?, expanded?, foot?, footer?, pagination?, empty? }} [classNames]
 */
export const GlassTable = forwardRef(function GlassTable(props, ref) {
  const [glass, rest] = splitGlassProps(props);
  const {
    columns = [],
    data = [],
    rowKey = 'id',
    sort,
    defaultSort = null,
    onSortChange,
    sortable = false,
    manualSorting,
    search,
    defaultSearch = '',
    onSearchChange,
    searchable = false,
    searchPlaceholder,
    filterFn,
    manualFiltering,
    pageSize = 0,
    page,
    defaultPage = 1,
    onPageChange,
    manualPagination,
    totalRows,
    showPageNumbers = true,
    selectionMode: selectionProp = 'none',
    selected,
    defaultSelected = [],
    onSelectionChange,
    isRowSelectable,
    selectOnRowClick = false,
    renderExpanded,
    expanded,
    defaultExpanded = [],
    onExpandedChange,
    singleExpand = false,
    expandOnRowClick = false,
    onRowClick,
    getRowProps,
    density = 'normal',
    dividers = 'rows',
    striped = false,
    hoverable = true,
    stickyHeader = true,
    hideHeader = false,
    maxHeight,
    minWidth,
    layout = 'auto',
    loading = false,
    loadingRows = 5,
    empty,
    title,
    description,
    toolbar,
    footer,
    caption,
    labels: labelsProp,
    classNames = {},
    className,
    style,
    ...domProps
  } = rest;

  const selectionMode = selectionProp === true ? 'multiple' : selectionProp || 'none';
  const labels = { ...TABLE_LABELS, ...labelsProp };
  const D = DENSITY[density] ?? DENSITY.normal;

  const t = useTableState({
    data,
    columns,
    rowKey,
    sort,
    defaultSort,
    onSortChange,
    manualSorting,
    search,
    defaultSearch,
    onSearchChange,
    filterFn,
    manualFiltering,
    pageSize,
    page,
    defaultPage,
    onPageChange,
    manualPagination,
    totalRows,
    selectionMode,
    selected,
    defaultSelected,
    onSelectionChange,
    isRowSelectable,
    expanded,
    defaultExpanded,
    onExpandedChange,
    singleExpand,
  });

  const cols = t.visibleColumns;
  const hasSelect = selectionMode !== 'none';
  const hasExpand = typeof renderExpanded === 'function';
  const colCount = cols.length + (hasSelect ? 1 : 0) + (hasExpand ? 1 : 0);
  const hasColumnFooter = cols.some((c) => c.footer !== undefined);
  const showToolbar = title || description || searchable || toolbar;
  const footerContent = call(footer, t);
  const selectionSummary = selectionMode === 'multiple' && t.selected.length > 0 ? labels.selected(t.selected.length) : null;
  const showFooter = pageSize > 0 || footerContent || selectionSummary;
  const clickable = Boolean(onRowClick || selectOnRowClick || expandOnRowClick);

  const lineTop = dividers !== 'none' && 'border-t border-(--lg-divider)';
  const lineLeft = dividers === 'all' && 'border-l border-(--lg-divider) first:border-l-0';

  const headCell = cn(
    D.head,
    'text-[12.5px] font-medium whitespace-nowrap text-(--lg-muted)',
    stickyHeader && 'sticky top-0 z-[1] bg-(--lg-head-bg) backdrop-blur-xl',
    dividers === 'none' && 'border-b border-(--lg-divider)',
    lineLeft,
    classNames.headerCell,
  );
  const bodyCell = (extra) => cn(D.cell, 'align-middle', lineTop, lineLeft, extra, classNames.cell);
  const stop = (e) => e.stopPropagation();

  const renderRows = () => {
    if (loading) {
      return Array.from({ length: loadingRows }, (_, r) => (
        <tr key={`sk${r}`} aria-hidden="true" className={classNames.row}>
          {Array.from({ length: colCount }, (_, c) => (
            <td key={c} className={bodyCell()}>
              <div
                className="h-3 animate-pulse rounded-full bg-(--lg-divider) motion-reduce:animate-none"
                style={{ width: SKELETON_WIDTHS[(r + c) % SKELETON_WIDTHS.length] }}
              />
            </td>
          ))}
        </tr>
      ));
    }

    if (t.rows.length === 0) {
      return (
        <tr>
          <td colSpan={colCount} className={cn('px-4 py-14 text-center text-(--lg-muted)', lineTop, classNames.empty)}>
            {empty !== undefined ? call(empty, t) : t.search?.trim() ? labels.noResults(t.search) : labels.empty}
          </td>
        </tr>
      );
    }

    return t.rows.map((entry, i) => {
      const { row, key } = entry;
      const isSel = t.isSelected(key);
      const isOpen = hasExpand && t.isExpanded(key);
      const ctx = {
        index: entry.index,
        key,
        selected: isSel,
        expanded: isOpen,
        toggleSelected: () => t.toggleRow(key),
        toggleExpanded: () => t.toggleExpanded(key),
      };
      const { className: rowClassName, onClick: rowOnClick, ...rowProps } = getRowProps?.(row, ctx) ?? {};

      return (
        <Fragment key={key}>
          <tr
            {...rowProps}
            data-selected={isSel || undefined}
            data-expanded={isOpen || undefined}
            onClick={
              clickable || rowOnClick
                ? (e) => {
                    rowOnClick?.(e);
                    if (selectOnRowClick && t.canSelect(row)) t.toggleRow(key);
                    if (expandOnRowClick && hasExpand) t.toggleExpanded(key);
                    onRowClick?.(row, e, ctx);
                  }
                : undefined
            }
            className={cn(
              'transition-colors duration-150',
              clickable && 'cursor-pointer',
              striped && i % 2 === 1 && 'bg-(--lg-row-stripe)',
              hoverable && 'hover:bg-(--lg-row-hover)',
              isSel && 'bg-(--lg-row-selected) hover:bg-(--lg-row-selected)',
              classNames.row,
              rowClassName,
            )}
          >
            {hasSelect && (
              <td className={bodyCell('w-px pr-0')} onClick={stop}>
                <GlassCheckbox
                  size="sm"
                  checked={isSel}
                  disabled={!t.canSelect(row)}
                  onChange={() => t.toggleRow(key)}
                  aria-label={labels.selectRow}
                  className="align-middle"
                />
              </td>
            )}
            {hasExpand && (
              <td className={bodyCell('w-px pr-0')} onClick={stop}>
                <button
                  type="button"
                  onClick={() => t.toggleExpanded(key)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? labels.collapse : labels.expand}
                  className="grid size-7 cursor-pointer appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-inherit transition hover:bg-(--lg-row-hover) focus-visible:outline-2 focus-visible:outline-(--lg-text)"
                >
                  <span className={cn('grid transition-transform duration-300 ease-(--lg-spring)', isOpen && 'rotate-90')}>{EXPAND_ICON}</span>
                </button>
              </td>
            )}
            {cols.map((col) => {
              const value = getCellValue(row, col);
              const content = col.cell ? col.cell(value, row, ctx) : display(value, col, row);
              return (
                <td
                  key={col.key}
                  className={bodyCell(cn(ALIGN[col.align], !col.wrap && 'whitespace-nowrap', col.className))}
                  style={{ width: col.width, minWidth: col.minWidth, maxWidth: col.maxWidth }}
                >
                  {col.truncate ? <div className="truncate">{content}</div> : content}
                </td>
              );
            })}
          </tr>
          {isOpen && (
            <tr data-expanded-content="">
              <td colSpan={colCount} className={cn(D.cell, lineTop, 'bg-(--lg-row-stripe)', classNames.expanded)}>
                {renderExpanded(row, ctx)}
              </td>
            </tr>
          )}
        </Fragment>
      );
    });
  };

  return (
    <GlassSurface
      ref={ref}
      {...glass}
      className={cn('flex max-w-full flex-col overflow-hidden', D.text, className, classNames.root)}
      style={style}
      aria-busy={loading || undefined}
      {...domProps}
    >
      {showToolbar && (
        <div className={cn('flex flex-wrap items-center gap-x-4 gap-y-3 pt-4 pb-3', D.edge, classNames.toolbar)}>
          {(title || description) && (
            <div className="min-w-0 flex-1">
              {title && <div className={cn('text-[17px] leading-tight font-semibold', classNames.title)}>{title}</div>}
              {description && <div className={cn('mt-0.5 text-[13px] text-(--lg-muted)', classNames.description)}>{description}</div>}
            </div>
          )}
          <div className={cn('flex min-w-0 flex-wrap items-center gap-2', !(title || description) && 'flex-1')}>
            {searchable && (
              <TableSearch
                value={t.search}
                onChange={t.setSearch}
                placeholder={searchPlaceholder ?? labels.search}
                clearLabel={labels.clearSearch}
                className={classNames.search}
              />
            )}
            {call(toolbar, t)}
          </div>
        </div>
      )}

      <div className={cn('min-h-0 overflow-auto overscroll-contain', classNames.scroll)} style={{ maxHeight }}>
        <table
          className={cn('w-full border-separate border-spacing-0 text-left', classNames.table)}
          style={{ minWidth, tableLayout: layout }}
          aria-label={caption ? undefined : typeof title === 'string' ? title : undefined}
        >
          {caption && <caption className="sr-only">{caption}</caption>}
          {!hideHeader && (
            <thead className={classNames.head}>
              <tr className={classNames.headerRow}>
                {hasSelect && (
                  <th scope="col" className={cn(headCell, 'w-px pr-0')}>
                    {selectionMode === 'multiple' && (
                      <GlassCheckbox
                        size="sm"
                        checked={t.allPageSelected}
                        indeterminate={t.somePageSelected}
                        onChange={t.togglePage}
                        disabled={loading || t.rows.length === 0}
                        aria-label={labels.selectAll}
                        className="align-middle"
                      />
                    )}
                  </th>
                )}
                {hasExpand && <th scope="col" className={cn(headCell, 'w-px pr-0')} aria-hidden="true" />}
                {cols.map((col) => {
                  const isSortable = col.sortable ?? sortable;
                  const active = t.sort?.key === col.key ? t.sort.direction : undefined;
                  const label = call(col.header ?? col.key, { column: col, sort: t.sort });
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      aria-sort={active ? (active === 'asc' ? 'ascending' : 'descending') : isSortable ? 'none' : undefined}
                      className={cn(headCell, ALIGN[col.align], col.headerClassName)}
                      style={{ width: col.width, minWidth: col.minWidth, maxWidth: col.maxWidth }}
                    >
                      {isSortable ? (
                        <button
                          type="button"
                          onClick={() => t.toggleSort(col.key)}
                          className={cn(
                            'inline-flex w-full cursor-pointer appearance-none items-center gap-1.5 border-0 bg-transparent p-0 font-[inherit] text-inherit',
                            'transition-colors hover:text-(--lg-text) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--lg-text)',
                            active && 'text-(--lg-text)',
                            JUSTIFY[col.align] ?? JUSTIFY.left,
                          )}
                        >
                          {label}
                          <SortIndicator direction={active} />
                        </button>
                      ) : (
                        label
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
          )}
          <tbody className={classNames.body}>{renderRows()}</tbody>
          {hasColumnFooter && !loading && (
            <tfoot className={classNames.foot}>
              <tr>
                {hasSelect && <td className={bodyCell()} />}
                {hasExpand && <td className={bodyCell()} />}
                {cols.map((col) => (
                  <td key={col.key} className={bodyCell(cn('font-semibold whitespace-nowrap', ALIGN[col.align]))}>
                    {call(col.footer, t.filteredRows.map((e) => e.row))}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {showFooter && (
        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-(--lg-divider) py-2.5',
            D.edge,
            classNames.footer,
          )}
        >
          <div className="min-w-0 text-[13px] text-(--lg-muted)">{footerContent ?? selectionSummary}</div>
          {pageSize > 0 && (
            <TablePagination
              page={t.page}
              pageCount={t.pageCount}
              pageSize={pageSize}
              total={t.total}
              onPageChange={t.setPage}
              labels={labels}
              showPageNumbers={showPageNumbers}
              className={classNames.pagination}
            />
          )}
        </div>
      )}
    </GlassSurface>
  );
});
