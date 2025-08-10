export function Progress({ value = 0, className = "" }: { value?: number; className?: string }) {
  return (
    <div className={`h-2 w-full bg-slate-200 rounded-full ${className}`}>
      <div className="h-2 bg-emerald-600 rounded-full" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
