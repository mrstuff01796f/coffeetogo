import React from 'react';

type DivProps = React.HTMLAttributes<HTMLDivElement>;
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost';
  size?: 'default' | 'sm' | 'icon';
};

export function Card({ className = '', ...props }: DivProps) {
  return <div className={`rounded-xl border bg-white ${className}`} {...props} />;
}

export function CardHeader({ className = '', ...props }: DivProps) {
  return <div className={`p-4 ${className}`} {...props} />;
}

export function CardTitle({ className = '', ...props }: DivProps) {
  return <div className={`text-lg font-semibold ${className}`} {...props} />;
}

export function CardDescription({ className = '', ...props }: DivProps) {
  return <div className={`text-sm text-slate-500 ${className}`} {...props} />;
}

export function CardContent({ className = '', ...props }: DivProps) {
  return <div className={`p-4 ${className}`} {...props} />;
}

export function Badge({ className = '', ...props }: DivProps) {
  return <span className={`inline-flex items-center text-xs px-2 py-1 rounded-full bg-slate-200 ${className}`} {...props} />;
}

export function Input({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`w-full bg-transparent outline-none ${className}`} {...props} />;
}

export function Separator() {
  return <hr className="border-slate-200" />;
}

export function Button({ className = '', variant = 'default', size = 'default', ...props }: BtnProps) {
  const variantCls: Record<string, string> = {
    default: 'bg-slate-900 text-white hover:bg-slate-800',
    outline: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    ghost: 'bg-transparent text-slate-900 hover:bg-slate-100',
  };
  const sizeCls: Record<string, string> = {
    default: 'px-4 py-2',
    sm: 'px-3 py-1.5 text-sm',
    icon: 'p-2',
  };
  return <button className={`inline-flex items-center justify-center gap-2 rounded-lg transition disabled:opacity-50 ${variantCls[variant]} ${sizeCls[size]} ${className}`} {...props} />;
}

export function Switch({ checked, onCheckedChange }: { checked: boolean; onCheckedChange: (next: boolean) => void }) {
  return (
    <button
      onClick={() => onCheckedChange(!checked)}
      className={`h-6 w-11 rounded-full p-1 transition ${checked ? 'bg-slate-900' : 'bg-slate-300'}`}
    >
      <span className={`block h-4 w-4 rounded-full bg-white transition ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );
}
