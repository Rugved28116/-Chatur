export default function Alerts({ analysis }) {
  const duplicates = analysis?.duplicates || [];
  const anomalies = analysis?.anomalies || [];
  const hasAlerts = duplicates.length > 0 || anomalies.length > 0;

  return (
    <section className="card flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white">System Alerts</h2>
        {hasAlerts && (
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
            {duplicates.length + anomalies.length} Actions Required
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-4">
        {duplicates.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-wider">Duplicate Payments</h3>
            {duplicates.map((d, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 px-3 rounded-md bg-white/5 border border-white/5 text-sm">
                <span className="text-zinc-300 font-medium">{d.vendor}</span>
                <span className="text-amber-400 font-semibold">₹{Number(d.amount).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        )}

        {anomalies.length > 0 && (
          <div className="flex flex-col gap-2 mt-2">
            <h3 className="text-xs font-semibold text-red-500 uppercase tracking-wider">Anomalies Detected</h3>
            {anomalies.map((a, i) => (
              <div key={i} className="py-2.5 px-3 rounded-md bg-red-500/5 border border-red-500/10 text-sm text-zinc-300 flex items-start gap-3">
                <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span className="leading-snug">{a}</span>
              </div>
            ))}
          </div>
        )}

        {!hasAlerts && (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8 min-h-[200px] rounded-lg border border-dashed border-white/10 bg-white/[0.02]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <p className="text-sm font-medium text-emerald-400">All Systems Clear</p>
            <p className="text-xs text-zinc-500 mt-1">No anomalies or duplicates found in the analyzed data.</p>
          </div>
        )}
      </div>
    </section>
  );
}