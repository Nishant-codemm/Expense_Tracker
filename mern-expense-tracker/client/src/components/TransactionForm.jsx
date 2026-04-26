import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import api from '../api/axios.js';

export default function TransactionForm({ onAdded }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setErr('');
    const t = title.trim();
    const a = Number(amount);
    if (!t || !Number.isFinite(a) || a <= 0) {
      setErr('Provide a title and positive amount');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/transactions', { title: t, amount: a, type });
      setTitle(''); setAmount('');
      onAdded();
    } catch (e) {
      setErr(e?.response?.data?.message || 'Failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow space-y-3">
      <h2 className="font-semibold">Add Transaction</h2>
      {err && <div className="text-sm text-red-600">{err}</div>}
      <div className="grid sm:grid-cols-[1fr,140px,auto] gap-3">
        <input
          value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="Title"
          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
        />
        <input
          type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount"
          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent"
        />
        <div className="flex border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden text-sm">
          <button type="button" onClick={() => setType('income')}
            className={`px-3 ${type === 'income' ? 'bg-emerald-500 text-white' : ''}`}>Income</button>
          <button type="button" onClick={() => setType('expense')}
            className={`px-3 ${type === 'expense' ? 'bg-rose-500 text-white' : ''}`}>Expense</button>
        </div>
      </div>
      <button type="submit" disabled={submitting}
        className="inline-flex items-center px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60">
        {submitting ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
        Add
      </button>
    </form>
  );
}
