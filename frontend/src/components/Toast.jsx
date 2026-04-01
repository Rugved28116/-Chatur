export function Toast({ toast, onClose }) {
  const isError = toast.type === "error";

  return (
    <div
      className="animate-slide-up bg-zinc-900 border border-zinc-800 rounded-lg shadow-lg flex items-start gap-4 p-4 min-w-[320px] max-w-sm pointer-events-auto"
    >
      <div className={`flex-shrink-0 mt-0.5 ${isError ? 'text-red-500' : 'text-emerald-500'}`}>
        {isError ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-white">{toast.title}</h3>
        {toast.message && (
          <p className="text-sm text-zinc-400">{toast.message}</p>
        )}
      </div>

      <button
        onClick={onClose}
        className="flex-shrink-0 text-zinc-500 hover:text-white transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}