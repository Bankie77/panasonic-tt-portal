import * as React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "outline" | "default" };
export function Button({ className = "", variant = "default", ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition";
  const variantCls = variant === "outline" ? "border border-slate-300 bg-white hover:bg-slate-50" : "bg-emerald-600 text-white hover:bg-emerald-700";
  return <button className={`${base} ${variantCls} ${className}`} {...props} />;
}
