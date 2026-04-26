import { Trash2, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { format } from 'date-fns';
import api from '../api/axios.js';

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export default function TransactionList({ transactions, filter, onFilterChange, onDeleted }) {
  const filtered = transactions.filter((t) => filter === 'all' || t.type === filter);

  async function handleDelete(id) {
    if (!confirm('Delete this transaction?')) return;
    await api.delete(`/transactions/${id}`);
    onDeleted();
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow">
      <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <h2 className="font-semibold">Transactions</h2>
        <div className="flex border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden text-sm">
          {['all', 'income', 'expense'].map((f) => (
            <button key={f} onClick={() => onFilterChange(f)}
              className={`px-3 py-1 capitalize ${filter === f ? 'bg-slate-200 dark:bg-slate-800' : ''}`}>
              {f}
            </button>
          ))}
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="p-10 text-center text-slate-500">No transactions yet.</div>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-slate-800">
          {filtered.map((t) => (
            <li key={t._id} className="p-4 flex items-center gap-4">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                t.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
              }`}>
                {t.type === 'income' ? <ArrowUpCircle /> : <ArrowDownCircle />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{t.title}</div>
                <div className="text-xs text-slate-500">{format(new Date(t.date), 'MMM d, yyyy')}</div>
              </div>
              <div className={`font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {t.type === 'income' ? '+' : '−'}{fmt(t.amount)}
              </div>
              <button onClick={() => handleDelete(t._id)} className="p-2 text-slate-400 hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
