import { useEffect, useRef, useState } from "react";

function useCountUp(target, duration = 1000) {
  const [value, setValue] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    const num = parseFloat(String(target).replace(/[^0-9.-]/g, ""));
    if (isNaN(num)) { setValue(target); return; }
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(num * eased));
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return value;
}

const TONES = {
  success: { color: "var(--success)", bg: "var(--success-dim)" },
  warning: { color: "var(--warning)", bg: "var(--warning-dim)" },
  danger: { color: "var(--danger)", bg: "var(--danger-dim)" },
  neutral: { color: "var(--brand)", bg: "var(--brand-dim)" },
};

export default function StatsCard({ title, value, subtitle, tone = "neutral", icon }) {
  const t = TONES[tone] || TONES.neutral;

  const numMatch = String(value).match(/[\d,.]+/);
  const numPart = numMatch ? numMatch[0].replace(/,/g, "") : null;
  const animated = useCountUp(numPart || 0);
  const display = numPart
    ? String(value).replace(numMatch[0], Number(animated).toLocaleString("en-IN"))
    : value;

  return (
    <div className="card card-interactive flex flex-col p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-zinc-400">
          {title}
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-md" style={{ background: t.bg, color: t.color }}>
          {icon || "•"}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-2xl font-semibold tracking-tight text-white">
          {display}
        </span>
        {subtitle && (
          <span className="text-sm font-medium" style={{ color: t.color }}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}