import { useCallback, useRef, useState } from "react";

export default function Upload({ onUpload, disabled }) {
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (!file || disabled) return;
      setFileName(file.name);
      onUpload(file);
    },
    [onUpload, disabled]
  );

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragging(false);
      handleFile(e.dataTransfer?.files?.[0]);
    },
    [handleFile]
  );

  return (
    <div
      className={`card card-interactive relative overflow-hidden transition-all duration-300 ease-in-out ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDrop={onDrop}
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onClick={() => { if (!disabled) inputRef.current?.click(); }}
      style={{
        borderStyle: "dashed",
        borderColor: dragging ? "var(--brand)" : "var(--border-default)",
        background: dragging ? "var(--brand-dim)" : "var(--bg-card)",
      }}
    >
      <div className="flex flex-col items-center justify-center py-8">
        <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 border border-white/10 ${dragging ? 'text-indigo-400' : 'text-zinc-400'} transition-colors`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>

        <h3 className="text-base font-medium text-white mb-1">
          {dragging ? "Drop your CSV here" : "Upload your transactions"}
        </h3>

        <p className="text-sm text-zinc-400 mb-6 text-center max-w-sm">
          {fileName ? (
            <span className="text-indigo-400 font-medium">{fileName}</span>
          ) : (
            "Drag & drop your CSV file here or click to browse. We'll analyze it instantly."
          )}
        </p>

        <div className="flex items-center gap-3">
          <span className="badge">.csv format</span>
          <span className="badge">date, amount, vendor</span>
        </div>
      </div>

      <input ref={inputRef} type="file" accept=".csv" disabled={disabled} onChange={(e) => handleFile(e.target.files[0])} className="hidden" />
    </div>
  );
}