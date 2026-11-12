import { GlassAvatar, GlassBadge, Sparkline } from '../../src';

/* Column definitions for the Table page. Cell renderers are plain functions, not components. */

export const money = (v) => `$${v.toLocaleString('en-US')}`;
export const shortDate = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const STATUS_TONES = { Active: 'positive', Invited: 'warning', Paused: 'neutral' };

/**
 * @param {{ activity?: boolean, footer?: boolean }} opts
 */
export function peopleColumns({ activity = true, footer = false } = {}) {
  return [
    {
      key: 'name',
      header: 'Name',
      minWidth: 210,
      searchValue: (r) => `${r.name} ${r.email}`,
      cell: (name, row) => (
        <div className="flex items-center gap-3">
          <GlassAvatar name={name} size="sm" />
          <span className="min-w-0">
            <span className="block truncate font-medium">{name}</span>
            <span className="block truncate text-[12px] text-(--lg-muted)">{row.email}</span>
          </span>
        </div>
      ),
      footer: footer ? (rows) => `${rows.length} people` : undefined,
    },
    { key: 'role', header: 'Role' },
    { key: 'team', header: 'Team' },
    {
      key: 'status',
      header: 'Status',
      cell: (status) => (
        <GlassBadge tone={STATUS_TONES[status]} dot>
          {status}
        </GlassBadge>
      ),
    },
    {
      key: 'activity',
      header: 'Activity',
      hidden: !activity,
      sortable: false,
      searchable: false,
      width: 96,
      cell: (values) => <Sparkline data={values} width={80} height={22} strokeWidth={1.75} className="opacity-80" />,
    },
    {
      key: 'revenue',
      header: 'Revenue',
      align: 'right',
      format: money,
      className: 'tabular-nums',
      footer: footer ? (rows) => money(rows.reduce((s, r) => s + r.revenue, 0)) : undefined,
    },
    { key: 'joined', header: 'Joined', format: shortDate, className: 'text-(--lg-muted)' },
  ];
}
