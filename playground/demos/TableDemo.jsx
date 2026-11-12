import { useMemo } from 'react';
import { GlassButton, GlassTable } from '../../src';
import { pickGlass } from '../data/glass';
import { peopleColumns } from '../data/tableColumns';
import { PEOPLE } from '../data/tableData';

const renderDetails = (row) => (
  <div className="grid gap-1 text-[13px] sm:grid-cols-3">
    <span>
      <span className="text-(--lg-muted)">Email </span>
      {row.email}
    </span>
    <span>
      <span className="text-(--lg-muted)">Team </span>
      {row.team}
    </span>
    <span>
      <span className="text-(--lg-muted)">ID </span>
      {row.id}
    </span>
  </div>
);

const renderToolbar = (t) =>
  t.selected.length > 0 ? (
    <GlassButton size="sm" onClick={t.clearSelection}>
      Clear {t.selected.length}
    </GlassButton>
  ) : (
    <GlassButton size="sm" prominent>
      Invite
    </GlassButton>
  );

export function TableDemo({ p }) {
  const columns = useMemo(() => peopleColumns({ activity: p.activity, footer: p.columnFooter }), [p.activity, p.columnFooter]);

  return (
    <GlassTable
      {...pickGlass(p)}
      // fresh state when paging or selection mode changes, so the demo starts clean
      key={`${p.selectionMode}-${p.pageSize}-${p.sortable}`}
      columns={columns}
      data={p.empty ? [] : PEOPLE}
      title={p.showTitle ? 'Team' : undefined}
      description={p.showTitle ? `${PEOPLE.length} members across 5 teams` : undefined}
      searchable={p.searchable}
      sortable={p.sortable}
      defaultSort={p.sortable ? { key: 'revenue', direction: 'desc' } : null}
      pageSize={Number(p.pageSize)}
      selectionMode={p.selectionMode}
      renderExpanded={p.expandable ? renderDetails : undefined}
      density={p.density}
      dividers={p.dividers}
      striped={p.striped}
      hoverable={p.hoverable}
      stickyHeader={p.stickyHeader}
      maxHeight={p.maxHeight || undefined}
      loading={p.loading}
      toolbar={p.showToolbar ? renderToolbar : undefined}
      radius={p.radius}
      style={{ width: p.width, maxWidth: '100%' }}
    />
  );
}
