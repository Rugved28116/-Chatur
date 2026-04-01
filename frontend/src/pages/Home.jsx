import { useMemo, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Upload from "../components/Upload.jsx";
import Dashboard from "../components/Dashboard.jsx";
import Alerts from "../components/Alerts.jsx";
import Insights from "../components/Insights.jsx";
import { fetchAnalysis, generateInsights, uploadFile } from "../lib/api.js";
import { Toast } from "../components/Toast.jsx";

function buildSummary(analysis) {
  if (!analysis) return "";
  return JSON.stringify(
    {
      cashFlowRisk: analysis.cashFlowRisk,
      incomeTotal: analysis.incomeTotal,
      expenseTotal: analysis.expenseTotal,
      financialHealthScore: analysis.financialHealthScore,
      duplicates: analysis.duplicates,
      anomalies: analysis.anomalies,
    },
    null, 2
  );
}

export default function Home() {
  const [analysis, setAnalysis] = useState(null);
  const [insight, setInsight] = useState("");
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [toast, setToast] = useState(null);

  const summaryText = useMemo(() => buildSummary(analysis), [analysis]);

  function showToast(next) {
    setToast(next);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 4500);
  }

  async function handleUpload(file) {
    setInsight("");
    setLoadingAnalyze(true);
    try {
      const up = await uploadFile(file);
      showToast({ type: "success", title: "Upload complete", message: `Processed ${up.count} transactions.` });
      const a = await fetchAnalysis();
      setAnalysis(a);
    } catch (err) {
      showToast({ type: "error", title: "Upload failed", message: err?.response?.data?.error || err?.message });
    } finally {
      setLoadingAnalyze(false);
    }
  }

  async function handleGenerateInsights() {
    if (!analysis) return;
    setLoadingInsights(true);
    try {
      const res = await generateInsights(summaryText);
      setInsight(res.insight || "");
    } catch (err) {
      showToast({ type: "error", title: "Analysis failed", message: String(err?.response?.data?.detail || err?.response?.data?.error || err?.message) });
    } finally {
      setLoadingInsights(false);
    }
  }

  return (
    <div className="min-h-screen relative flex flex-col bg-zinc-950">
      {/* Subtle Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 flex justify-center overflow-hidden">
        <div className="absolute -top-[10%] w-[800px] h-[400px] rounded-[100%] bg-indigo-500/10 blur-[100px]" />
      </div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern opacity-50" />

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 space-y-8 px-6 py-12">

        {/* HERO SECTION */}
        <div className="animate-slide-up flex flex-col items-center text-center space-y-6 pt-4 pb-8">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-zinc-300 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2"></span>
            AI-Powered CFO Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white max-w-3xl">
            Financial intelligence, <br className="hidden md:block" />
            <span className="text-zinc-400">automated for your business.</span>
          </h1>
          <p className="text-base text-zinc-400 max-w-2xl">
            Upload your transaction history to instantly detect anomalies, find duplicate payments, and generate AI-driven financial insights.
          </p>
        </div>

        {/* WORKSPACE */}
        <div className="space-y-6 animate-slide-up delay-150">
          <Upload onUpload={handleUpload} disabled={loadingAnalyze} />

          {loadingAnalyze && (
            <div className="card text-center py-12 animate-fade-in flex flex-col items-center justify-center">
              <div className="h-6 w-6 rounded-full border-2 border-zinc-700 border-t-white animate-spin mb-4" />
              <h3 className="text-sm font-medium text-white">Analyzing Transactions...</h3>
              <p className="text-sm text-zinc-500 mt-1">Applying machine learning models to your data</p>
            </div>
          )}

          {!loadingAnalyze && analysis && (
            <div className="space-y-6 animate-fade-in">
              <Dashboard analysis={analysis} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <Alerts analysis={analysis} />
                <Insights insight={insight} onGenerate={handleGenerateInsights} loading={loadingInsights} />
              </div>
            </div>
          )}
        </div>

      </main>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50">
          <Toast toast={toast} onClose={() => setToast(null)} />
        </div>
      )}
    </div>
  );
}