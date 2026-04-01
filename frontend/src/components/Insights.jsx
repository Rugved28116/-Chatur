import Spinner from "./Spinner.jsx";

export default function Insights({ insight, onGenerate, loading }) {
  return (
    <section className="card flex flex-col h-full bg-indigo-500/5 border-indigo-500/10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
          AI Intelligence
        </h2>
        <button
          onClick={onGenerate}
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? "Generating..." : "Generate Insights"}
        </button>
      </div>

      <div className="flex-1 flex flex-col h-full min-h-[200px]">
        {loading ? (
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="shimmer-block h-4 w-3/4 rounded"></div>
            <div className="shimmer-block h-4 w-full rounded"></div>
            <div className="shimmer-block h-4 w-5/6 rounded"></div>
            <div className="shimmer-block h-4 w-2/3 rounded mt-2"></div>
            <div className="flex items-center gap-2 text-xs text-indigo-400 mt-4">
              <Spinner />
              Processing financial patterns...
            </div>
          </div>
        ) : insight ? (
          <div className="prose prose-sm prose-invert max-w-none text-zinc-300">
            <p className="leading-relaxed whitespace-pre-wrap">{insight}</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-indigo-500/20 rounded-lg bg-indigo-500/[0.02]">
            <p className="text-sm text-zinc-400 mb-4 max-w-[250px]">
              Leverage our AI model to synthesize your financial data and extract actionable insights.
            </p>
            <button onClick={onGenerate} className="text-sm font-medium text-indigo-400 hover:text-indigo-300">
              Click Generate Insights above to start &rarr;
            </button>
          </div>
        )}
      </div>
    </section>
  );
}