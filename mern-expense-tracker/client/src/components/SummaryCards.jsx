const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export default function SummaryCards({ income, expense, balance }) {
  const items = [
    { label: 'Balance', value: balance, cls: 'from-indigo-500 to-violet-500' },
    { label: 'Income', value: income, cls: 'from-emerald-500 to-teal-500' },
    { label: 'Expense', value: expense, cls: 'from-rose-500 to-red-500' },
  ];
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {items.map((i) => (
        <div key={i.label} className={`rounded-2xl p-5 text-white bg-gradient-to-br ${i.cls} shadow-lg`}>
          <div className="text-sm opacity-90">{i.label}</div>
          <div className="text-3xl font-bold mt-2">{fmt(i.value)}</div>
        </div>
      ))}
    </div>
  );
}
