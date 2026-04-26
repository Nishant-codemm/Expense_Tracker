import { useEffect, useMemo, useState } from 'react';
import { Loader2 } from 'lucide-react';
import api from '../api/axios.js';
import Navbar from '../components/Navbar.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionList from '../components/TransactionList.jsx';
import Charts from '../components/Charts.jsx';

export default function Dashboard({ dark, onToggleDark }) {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState('');

  async function load() {
    try {
      setLoading(true);
      const { data } = await api.get('/transactions');
      setTransactions(data);
    } catch (e) {
      setErr(e?.response?.data?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  const totals = useMemo(() => {
    let income = 0, expense = 0;
    for (const t of transactions) (t.type === 'income' ? income += t.amount : expense += t.amount);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} onToggleDark={onToggleDark} />
      <main className="max-w-5xl mx-auto p-4 space-y-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <SummaryCards {...totals} />
        <Charts transactions={transactions} />
        <TransactionForm onAdded={load} />
        {loading ? (
          <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>
        ) : err ? (
          <div className="text-red-600 text-center">{err}</div>
        ) : (
          <TransactionList
            transactions={transactions}
            filter={filter}
            onFilterChange={setFilter}
            onDeleted={load}
          />
        )}
      </main>
    </div>
  );
}
