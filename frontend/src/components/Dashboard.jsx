import StatsCard from "./StatsCard.jsx";

function money(n) {
  return Number(n || 0).toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

function clamp01(x) { return Math.max(0, Math.min(1, x)); }

export default function Dashboard({ analysis }) {
  const income = analysis?.incomeTotal ?? 0;
  const expenses = analysis?.expenseTotal ?? 0;
  const score = analysis?.financialHealthScore ?? 100;
  const pct = Math.round(clamp01(score / 100) * 100);

  const label = pct >= 80 ? "Healthy Outlook" : pct >= 60 ? "Requires Attention" : "High Risk";
  const barColor = pct >= 80 ? "var(--success)" : pct >= 60 ? "var(--warning)" : "var(--danger)";

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Financial Overview</h2>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatsCard title="Total Income" value={money(income)} tone="success" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>} />
        <StatsCard title="Total Expenses" value={money(expenses)} tone="danger" icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>} />
        <StatsCard title="Health Score" value={score} subtitle={label} tone={pct >= 80 ? "success" : pct >= 60 ? "warning" : "danger"} icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3" /></svg>} />
      </div>

      {/* Health Bar */}
      <div className="card p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-zinc-300">Overall Health Index</span>
          <span className="text-lg font-semibold text-white">{pct}/100</span>
        </div>

        <div className="relative h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${pct}%`, background: barColor }}
          />
        </div>

        <div className="flex justify-between mt-3 text-xs font-medium text-zinc-500">
          <span>0 (Critical)</span>
          <div className="flex flex-col items-center relative -ml-8">
            <span className="absolute -top-6 h-4 w-[1px] bg-zinc-600"></span>
            60 (Threshold)
          </div>
          <span>100 (Optimal)</span>
        </div>
      </div>
    </section>
  );
}