import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  ChevronLeft,
  ChevronRight,
  Info,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { AdminAction, AdminResource } from '../types/admin';
import { hasPermission } from '../permissions/rbac';
import { useAdminAuth } from '../context/AdminAuthContext';
import { Badge, BadgeTone, Card } from '../../components/ui/DisplayPrimitives';
import { Button } from '../../components/ui/Button';

export const AdminPageHeader: React.FC<{
  badge?: string;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}> = ({ badge, title, subtitle, actions }) => (
  <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
    <div className="space-y-1">
      {badge && <Badge tone="violet">{badge}</Badge>}
      <h1 className="font-display font-bold text-2xl tracking-tight text-[var(--text-primary)]">
        {title}
      </h1>
      <p className="text-xs sm:text-sm text-[var(--text-muted)]">{subtitle}</p>
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
);

export const AdminKpiCard: React.FC<{
  label: string;
  value: string | number;
  sublabel: string;
  definition: string;
  source: string;
  tone?: BadgeTone;
}> = ({ label, value, sublabel, definition, source, tone = 'violet' }) => (
  <Card padding="md" className="space-y-2">
    <div className="flex items-center justify-between gap-2">
      <span className="type-label text-[var(--text-muted)]">{label}</span>
      <span title={`${definition} (Source: ${source})`} className="text-[var(--text-muted)] cursor-help">
        <Info className="w-3.5 h-3.5" />
      </span>
    </div>
    <div className="font-display font-bold text-2xl text-[var(--text-primary)] tabular-nums">
      {value}
    </div>
    <div className="flex items-center justify-between gap-2 text-[11px]">
      <span className="text-[var(--text-muted)] truncate">{sublabel}</span>
      <Badge tone={tone}>{source}</Badge>
    </div>
  </Card>
);

export const AdminStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const norm = status.toLowerCase();
  let tone: BadgeTone = 'neutral';
  if (['active', 'published', 'approved', 'verified', 'healthy', 'resolved'].includes(norm)) {
    tone = 'success';
  } else if (['review', 'pending', 'warning', 'flagged', 'draft'].includes(norm)) {
    tone = 'warning';
  } else if (['suspended', 'rejected', 'critical', 'archived', 'blocked'].includes(norm)) {
    tone = 'error';
  } else if (['demo', 'simulated'].includes(norm)) {
    tone = 'violet';
  }
  return <Badge tone={tone}>{status}</Badge>;
};

export interface AdminColumn<T> {
  key: string;
  header: string;
  sortValue?: (row: T) => string | number;
  render: (row: T) => React.ReactNode;
}

export function AdminDataTable<T extends { id: string }>({
  rows,
  columns,
  searchPlaceholder = 'Search records...',
  searchMatch,
  onRowClick,
  selectable = false,
  bulkActions,
  emptyTitle = 'No matching records',
  emptyDescription = 'Try adjusting your search query or filters.',
  pageSize = 8,
}: {
  rows: T[];
  columns: AdminColumn<T>[];
  searchPlaceholder?: string;
  searchMatch: (row: T, query: string) => boolean;
  onRowClick?: (row: T) => void;
  selectable?: boolean;
  bulkActions?: (selectedIds: string[], clearSelection: () => void) => React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  pageSize?: number;
}) {
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q ? rows.filter((r) => searchMatch(r, q)) : rows;
    if (!sortKey) return base;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return base;
    const getter = col.sortValue;
    return [...base].sort((a, b) => {
      const av = getter(a);
      const bv = getter(b);
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, query, searchMatch, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleAll = () => {
    const pageIds = paged.map((r) => r.id);
    const allSelected = pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  return (
    <Card padding="md" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full h-9 pl-9 pr-3 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] outline-none focus:border-[#8B2CF5]"
          />
        </div>
        <div className="text-[11px] font-mono text-[var(--text-muted)]">
          {filtered.length} record{filtered.length === 1 ? '' : 's'}
        </div>
      </div>

      {selectable && selectedIds.length > 0 && bulkActions && (
        <div className="p-2.5 rounded-[10px] bg-[#8B2CF5]/10 border border-[#8B2CF5]/30 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#8B2CF5] dark:text-[#C98AFF]">
            {selectedIds.length} selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {bulkActions(selectedIds, () => setSelectedIds([]))}
          </div>
        </div>
      )}

      {paged.length === 0 ? (
        <div className="py-10 text-center space-y-1.5">
          <div className="text-sm font-semibold text-[var(--text-primary)]">{emptyTitle}</div>
          <div className="text-xs text-[var(--text-muted)]">{emptyDescription}</div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                {selectable && (
                  <th className="py-2.5 pr-3 w-8">
                    <input
                      type="checkbox"
                      aria-label="Select all rows on page"
                      checked={paged.length > 0 && paged.every((r) => selectedIds.includes(r.id))}
                      onChange={toggleAll}
                    />
                  </th>
                )}
                {columns.map((col) => (
                  <th key={col.key} className="py-2.5 pr-4 font-semibold whitespace-nowrap">
                    {col.sortValue ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.key)}
                        className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
                      >
                        <span>{col.header}</span>
                        <ArrowDownUp className="w-3 h-3" />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {paged.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={
                    onRowClick
                      ? 'hover:bg-[var(--bg-subtle)]/60 cursor-pointer transition-colors'
                      : undefined
                  }
                >
                  {selectable && (
                    <td className="py-2.5 pr-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select row ${row.id}`}
                        checked={selectedIds.includes(row.id)}
                        onChange={() =>
                          setSelectedIds((prev) =>
                            prev.includes(row.id)
                              ? prev.filter((id) => id !== row.id)
                              : [...prev, row.id]
                          )
                        }
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="py-2.5 pr-4 align-middle">
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
          <span>
            Page {safePage} of {totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="outline"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}

export const AdminDetailPanel: React.FC<{
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ open, title, subtitle, onClose, children }) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-xl h-full bg-[var(--bg-elevated)] border-l border-[var(--border-strong)] p-6 overflow-y-auto space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">{title}</h3>
            {subtitle && <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            aria-label="Close detail panel"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </aside>
    </div>
  );
};

export const AdminConfirmationDialog: React.FC<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  requireReason?: boolean;
  onCancel: () => void;
  onConfirm: (reason: string) => void;
}> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm Action',
  requireReason = false,
  onCancel,
  onConfirm,
}) => {
  const [reason, setReason] = useState('');
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md rounded-[20px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-6 space-y-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--status-warning-bg)] text-[var(--status-warning)] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="type-section-title text-[var(--text-primary)]">{title}</h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">{description}</p>
          </div>
        </div>
        {requireReason && (
          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
              Audit Reason (Required)
            </span>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Document reason for audit log..."
              className="w-full h-9 px-3 rounded-[9px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
            />
          </label>
        )}
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <Button size="sm" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            size="sm"
            variant="danger"
            disabled={requireReason && !reason.trim()}
            onClick={() => {
              onConfirm(reason.trim());
              setReason('');
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};

export const AdminPermissionGuard: React.FC<{
  resource: AdminResource;
  action?: AdminAction;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}> = ({ resource, action = 'view', children, fallback }) => {
  const { adminUser } = useAdminAuth();
  if (!hasPermission(adminUser?.role, resource, action)) {
    if (fallback !== undefined) return <>{fallback}</>;
    return (
      <Card padding="lg" className="border-[var(--status-error)]/30 space-y-2">
        <div className="flex items-center gap-2 text-[var(--status-error)] font-semibold text-sm">
          <ShieldAlert className="w-4 h-4" />
          Permission Required ({resource}:{action})
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          Your active role ({adminUser?.role ?? 'none'}) is not authorized for this operation.
        </p>
      </Card>
    );
  }
  return <>{children}</>;
};
