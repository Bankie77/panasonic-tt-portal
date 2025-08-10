import * as React from "react";
export function Accordion({ children, type, collapsible }: React.PropsWithChildren<{ type?: string; collapsible?: boolean }>) {
  return <div>{children}</div>;
}
export function AccordionItem({ value, children }: React.PropsWithChildren<{ value: string }>) {
  return <div className="border rounded-xl mb-2">{children}</div>;
}
export function AccordionTrigger({ children }: React.PropsWithChildren<{}>) {
  const [open, setOpen] = React.useState(false);
  return (
    <button onClick={()=>setOpen(o=>!o)} className="w-full text-left px-4 py-3 font-medium">
      {children}
    </button>
  );
}
export function AccordionContent({ children }: React.PropsWithChildren<{}>) {
  return <div className="px-4 pb-4 text-sm text-slate-700">{children}</div>;
}
