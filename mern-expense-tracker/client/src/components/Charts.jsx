import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { format, subMonths, startOfMonth } from 'date-fns';

const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export default function Charts({ transactions }) {
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const pieData = [
    { name: 'Income', value: totalIncome, color: '#10b981' },
    { name: 'Expense', value: totalExpense, color: '#ef4444' },
  ].filter((d) => d.value > 0);

  const months = Array.from({ length: 6 }, (_, i) => startOfMonth(subMonths(new Date(), 5 - i)));
  const barData = months.map((m) => {
    const key = format(m, 'yyyy-MM');
    const txs = transactions.filter((t) => format(new Date(t.date), 'yyyy-MM') === key);
    return {
      month: format(m, 'MMM'),
      income: txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0),
      expense: txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    };
  });

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow">
        <h3 className="font-semibold mb-2 text-sm uppercase text-slate-500">Income vs Expense</h3>
        {pieData.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={2}>
                {pieData.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : <Empty />}
      </div>
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 shadow">
        <h3 className="font-semibold mb-2 text-sm uppercase text-slate-500">Last 6 Months</h3>
        {transactions.length ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" /><YAxis />
              <Tooltip formatter={(v) => fmt(v)} /><Legend />
              <Bar dataKey="income" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <Empty />}
      </div>
    </div>
  );
}

function Empty() {
  return <div className="h-[260px] flex items-center justify-center text-slate-500 text-sm">Add transactions to see charts</div>;
}
