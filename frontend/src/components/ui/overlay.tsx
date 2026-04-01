import React from 'react';

export function Dialog({ open, children }: { open: boolean; onOpenChange?: (v: boolean) => void; children: React.ReactNode }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">{children}</div>;
}

export function DialogContent({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`w-full max-w-sm rounded-2xl bg-white p-4 ${className}`} {...props} />;
}

export function DialogHeader({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`space-y-1 ${className}`} {...props} />;
}

export function DialogTitle({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`font-semibold ${className}`} {...props} />;
}

export function DialogDescription({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`text-sm text-slate-500 ${className}`} {...props} />;
}

type TabsCtx = { value: string; onValueChange: (v: string) => void };
const TabsContext = React.createContext<TabsCtx | null>(null);

export function Tabs({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: React.ReactNode }) {
  return <TabsContext.Provider value={{ value, onValueChange }}>{children}</TabsContext.Provider>;
}

export function TabsList({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`inline-grid gap-1 bg-slate-100 p-1 ${className}`} {...props} />;
}

export function TabsTrigger({ value, className = '', children }: { value: string; className?: string; children: React.ReactNode }) {
  const ctx = React.useContext(TabsContext);
  const active = ctx?.value === value;
  return (
    <button
      onClick={() => ctx?.onValueChange(value)}
      className={`px-3 py-2 text-sm ${active ? 'bg-white shadow rounded-md' : 'text-slate-600'} ${className}`}
    >
      {children}
    </button>
  );
}
