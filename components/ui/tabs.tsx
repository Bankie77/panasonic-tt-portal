import * as React from "react";
type TabCtx = { value: string, setValue: (v:string)=>void };
const Ctx = React.createContext<TabCtx | null>(null);
export function Tabs({ defaultValue, children }: React.PropsWithChildren<{ defaultValue: string }>) {
  const [value, setValue] = React.useState(defaultValue);
  return <Ctx.Provider value={{value,setValue}}>{children}</Ctx.Provider>;
}
export function TabsList({ children, className="" }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`rounded-xl bg-slate-100 p-1 grid ${className}`}>{children}</div>;
}
export function TabsTrigger({ value, children }: React.PropsWithChildren<{ value: string }>) {
  const ctx = React.useContext(Ctx)!;
  const active = ctx.value === value;
  return (
    <button onClick={()=>ctx.setValue(value)} className={`px-3 py-2 text-sm rounded-lg transition ${active ? "bg-white shadow font-medium" : "opacity-70 hover:opacity-100"}`}>
      {children}
    </button>
  );
}
export function TabsContent({ value, children, className="" }: React.PropsWithChildren<{ value: string, className?: string }>) {
  const ctx = React.useContext(Ctx)!;
  if (ctx.value !== value) return null;
  return <div className={className}>{children}</div>;
}
