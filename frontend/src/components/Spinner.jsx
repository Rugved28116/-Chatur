export default function Spinner({ label = "Loading..." }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-400">
      <div className="relative flex h-4 w-4">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin" />
      </div>
      <span>{label}</span>
    </div>
  );
}
