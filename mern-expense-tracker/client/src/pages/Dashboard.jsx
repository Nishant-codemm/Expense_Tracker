import { useEffect, useMemo, useState, useCallback } from 'react';
import { Download } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import { formatCurrency, formatDate } from '../utils.js';
import Navbar from '../components/Navbar.jsx';
import SummaryCards, { SummaryCardsSkeleton } from '../components/SummaryCards.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionList, { TransactionListSkeleton } from '../components/TransactionList.jsx';
import Charts from '../components/Charts.jsx';

/**
 * Main dashboard page. Fetches all transactions and passes them
 * to child components for display and interaction.
 */
export default function Dashboard({ dark, onToggleDark }) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get('/transactions');
      setTransactions(data);
    } catch (err) {
      const message = err?.response?.data?.message || 'Failed to load transactions.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Compute totals once whenever transactions change
  const totals = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  /** Export all transactions to a CSV file. */
  function exportCSV() {
    if (transactions.length === 0) {
      toast.error('No transactions to export.');
      return;
    }

    const headers = ['Date', 'Title', 'Type', 'Category', 'Amount', 'Notes'];
    const rows = transactions.map((t) => [
      formatDate(t.date),
      `"${t.title.replace(/"/g, '""')}"`,   // escape quotes in title
      t.type,
      t.category || 'Other',
      formatCurrency(t.amount),
      `"${(t.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();

    URL.revokeObjectURL(url);
    toast.success('Transactions exported!');
  }

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} onToggleDark={onToggleDark} />

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Page header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {transactions.length > 0
                ? `${transactions.length} transaction${transactions.length !== 1 ? 's' : ''} — Balance: ${formatCurrency(totals.balance)}`
                : 'Track your income and expenses'}
            </p>
          </div>
          <button
            onClick={exportCSV}
            disabled={loading || transactions.length === 0}
            className="btn-ghost flex items-center gap-1.5 text-sm border border-slate-300 dark:border-slate-700 px-3 py-2"
            aria-label="Export transactions as CSV"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>

        {/* Summary cards */}
        {loading ? <SummaryCardsSkeleton /> : <SummaryCards {...totals} />}

        {/* Charts — only render once we have data */}
        {!loading && transactions.length > 0 && <Charts transactions={transactions} />}

        {/* Add transaction form */}
        <TransactionForm onAdded={fetchTransactions} />

        {/* Transaction list */}
        {loading ? (
          <TransactionListSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchTransactions} />
        ) : (
          <TransactionList transactions={transactions} onDeleted={fetchTransactions} />
        )}
      </main>
    </div>
  );
}

/** Shown when the API call fails with a retry button. */
function ErrorState({ message, onRetry }) {
  return (
    <div className="card p-10 text-center">
      <p className="text-red-600 dark:text-red-400 font-medium mb-3">{message}</p>
      <button onClick={onRetry} className="btn-primary px-6">
        Try again
      </button>
    </div>
  );
}
