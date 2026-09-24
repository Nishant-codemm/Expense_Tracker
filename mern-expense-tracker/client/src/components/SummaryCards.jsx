import { formatCurrency } from '../utils.js';

const CARDS = [
  {
    label: 'Balance',
    key: 'balance',
    gradient: 'from-indigo-500 to-violet-600',
    shadow: 'shadow-indigo-500/30',
  },
  {
    label: 'Total Income',
    key: 'income',
    gradient: 'from-emerald-500 to-teal-600',
    shadow: 'shadow-emerald-500/30',
  },
  {
    label: 'Total Expenses',
    key: 'expense',
    gradient: 'from-rose-500 to-red-600',
    shadow: 'shadow-rose-500/30',
  },
];

/** Displays the three summary metric cards at the top of the dashboard. */
export default function SummaryCards({ income, expense, balance }) {
  const values = { income, expense, balance };

  return (
    <div className="grid sm:grid-cols-3 gap-4" role="region" aria-label="Financial summary">
      {CARDS.map(({ label, key, gradient, shadow }) => (
        <div
          key={key}
          className={`rounded-2xl p-5 text-white bg-gradient-to-br ${gradient} shadow-lg ${shadow}`}
        >
          <div className="text-sm font-medium opacity-80">{label}</div>
          <div className="text-3xl font-bold mt-2 tabular-nums">{formatCurrency(values[key])}</div>
        </div>
      ))}
    </div>
  );
}

/** Skeleton version of SummaryCards shown while transactions are loading. */
export function SummaryCardsSkeleton() {
  return (
    <div className="grid sm:grid-cols-3 gap-4" aria-busy="true" aria-label="Loading summary">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-2xl p-5 h-24 skeleton" />
      ))}
    </div>
  );
}
