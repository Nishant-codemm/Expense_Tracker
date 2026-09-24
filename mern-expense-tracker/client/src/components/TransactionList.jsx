import { useState } from 'react';
import { Trash2, ArrowDownCircle, ArrowUpCircle, Search, Receipt } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { formatCurrency, formatDate, TYPE_COLORS, CATEGORIES } from '../utils.js';

const FILTER_TABS = ['all', 'income', 'expense'];

/** Skeleton rows shown while the transaction list is loading. */
export function TransactionListSkeleton() {
  return (
    <div className="card" aria-busy="true" aria-label="Loading transactions">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <div className="skeleton h-5 w-32 rounded" />
      </div>
      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {Array.from({ length: 4 }).map((_, i) => (
          <li key={i} className="p-4 flex items-center gap-4">
            <div className="skeleton h-10 w-10 rounded-full flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/2 rounded" />
              <div className="skeleton h-3 w-1/4 rounded" />
            </div>
            <div className="skeleton h-5 w-20 rounded" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Renders the transaction list with type filters, category filter, and search.
 */
export default function TransactionList({ transactions, onDeleted }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  // Client-side filtering (fast, no extra API call for simple cases)
  const filtered = transactions.filter((t) => {
    if (activeFilter !== 'all' && t.type !== activeFilter) return false;
    if (categoryFilter && t.category !== categoryFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  async function handleDelete(id) {
    if (!window.confirm('Delete this transaction?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/transactions/${id}`);
      toast.success('Transaction deleted.');
      onDeleted();
    } catch {
      toast.error('Failed to delete transaction.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="card" aria-label="Transaction list">
      {/* Header: title + search + filters */}
      <div className="p-4 space-y-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">Transactions</h2>

          {/* Search */}
          <div className="relative flex-1 min-w-[160px] max-w-xs">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-9 py-1.5 text-sm"
              aria-label="Search transactions"
            />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Type tabs */}
          <div
            className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-sm"
            role="tablist"
            aria-label="Filter by type"
          >
            {FILTER_TABS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={activeFilter === f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 capitalize transition-colors ${
                  activeFilter === f
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input py-1.5 text-sm w-auto"
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Transaction rows */}
      {filtered.length === 0 ? (
        <EmptyState hasTransactions={transactions.length > 0} />
      ) : (
        <ul
          className="divide-y divide-slate-200 dark:divide-slate-800"
          aria-label={`${filtered.length} transaction${filtered.length !== 1 ? 's' : ''}`}
        >
          {filtered.map((t) => (
            <TransactionRow
              key={t._id}
              transaction={t}
              onDelete={handleDelete}
              isDeleting={deletingId === t._id}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

/** A single row in the transaction list. */
function TransactionRow({ transaction: t, onDelete, isDeleting }) {
  const colors = TYPE_COLORS[t.type];
  const Icon = t.type === 'income' ? ArrowUpCircle : ArrowDownCircle;
  const sign = t.type === 'income' ? '+' : '−';

  return (
    <li className="p-4 flex items-center gap-4 animate-fade-in hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
      {/* Icon */}
      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${colors.bg}`}
        aria-hidden="true"
      >
        <Icon className={`h-5 w-5 ${colors.text}`} />
      </div>

      {/* Title + meta */}
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{t.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">{formatDate(t.date)}</span>
          {t.category && t.category !== 'Other' && (
            <span className="text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              {t.category}
            </span>
          )}
        </div>
        {t.notes && (
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 truncate">{t.notes}</p>
        )}
      </div>

      {/* Amount */}
      <span className={`font-semibold tabular-nums flex-shrink-0 ${colors.text}`}>
        {sign}{formatCurrency(t.amount)}
      </span>

      {/* Delete */}
      <button
        onClick={() => onDelete(t._id)}
        disabled={isDeleting}
        className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
        aria-label={`Delete ${t.title}`}
      >
        {isDeleting ? (
          <span className="h-4 w-4 block rounded-full border-2 border-red-400 border-t-transparent animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </li>
  );
}

/** Empty state shown when no transactions match the current filters. */
function EmptyState({ hasTransactions }) {
  return (
    <div className="p-12 text-center">
      <Receipt className="h-12 w-12 mx-auto text-slate-300 dark:text-slate-700 mb-3" aria-hidden="true" />
      <p className="font-medium text-slate-500 dark:text-slate-400">
        {hasTransactions ? 'No transactions match your filters.' : 'No transactions yet.'}
      </p>
      <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
        {hasTransactions ? 'Try clearing your search or filters.' : 'Add your first transaction above to get started.'}
      </p>
    </div>
  );
}
