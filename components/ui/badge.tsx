import * as React from "react";
export function Badge({ children, className = "", variant }: React.PropsWithChildren<{ className?: string; variant?: "secondary" | "outline" }>) {
  const cls = variant === "outline" ? "border border-slate-300 text-slate-700 bg-white" : "bg-slate-800 text-white";
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${cls} ${className}`}>{children}</span>;
}
