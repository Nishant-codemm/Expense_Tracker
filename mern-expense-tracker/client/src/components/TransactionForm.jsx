import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { CATEGORIES } from '../utils.js';

const DEFAULT_FORM = {
  title: '',
  amount: '',
  type: 'expense',
  category: 'Other',
  date: new Date().toISOString().slice(0, 10), // today's date in YYYY-MM-DD
  notes: '',
};

/**
 * Form for adding a new income or expense transaction.
 * Calls `onAdded` after a successful submission so the parent can refresh.
 */
export default function TransactionForm({ onAdded }) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function setType(type) {
    // Reset category when switching type since income/expense categories differ
    setForm((prev) => ({ ...prev, type, category: 'Other' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const title = form.title.trim();
    const amount = Number(form.amount);

    if (!title) {
      toast.error('Please enter a title.');
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error('Amount must be a positive number.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/transactions', {
        title,
        amount,
        type: form.type,
        category: form.category,
        date: form.date,
        notes: form.notes.trim() || undefined,
      });
      setForm(DEFAULT_FORM);
      toast.success('Transaction added!');
      onAdded();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add transaction.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card p-5" aria-label="Add transaction">
      <h2 className="font-semibold text-base mb-4">Add Transaction</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Row 1: Title + Amount + Type toggle */}
        <div className="grid sm:grid-cols-[1fr,160px,auto] gap-3 items-start">
          {/* Title */}
          <div>
            <label htmlFor="title" className="sr-only">Transaction title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Title (e.g. Groceries)"
              maxLength={100}
              value={form.title}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* Amount */}
          <div>
            <label htmlFor="amount" className="sr-only">Amount</label>
            <input
              id="amount"
              name="amount"
              type="number"
              placeholder="Amount"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              className="input"
              required
            />
          </div>

          {/* Income / Expense toggle */}
          <div
            className="flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden text-sm h-[42px]"
            role="group"
            aria-label="Transaction type"
          >
            <button
              type="button"
              onClick={() => setType('income')}
              aria-pressed={form.type === 'income'}
              className={`flex-1 px-3 font-medium transition-colors ${
                form.type === 'income'
                  ? 'bg-emerald-500 text-white'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() => setType('expense')}
              aria-pressed={form.type === 'expense'}
              className={`flex-1 px-3 font-medium transition-colors border-l border-slate-300 dark:border-slate-700 ${
                form.type === 'expense'
                  ? 'bg-rose-500 text-white'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              Expense
            </button>
          </div>
        </div>

        {/* Row 2: Category + Date */}
        <div className="grid sm:grid-cols-2 gap-3">
          {/* Category */}
          <div>
            <label htmlFor="category" className="sr-only">Category</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="input"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="sr-only">Transaction date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="input"
            />
          </div>
        </div>

        {/* Row 3: Notes (optional) */}
        <div>
          <label htmlFor="notes" className="sr-only">Notes (optional)</label>
          <input
            id="notes"
            name="notes"
            type="text"
            placeholder="Notes (optional)"
            maxLength={300}
            value={form.notes}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {submitting ? 'Adding…' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </section>
  );
}
