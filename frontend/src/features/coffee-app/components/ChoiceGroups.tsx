import type { MenuOption } from '../types';
import { rub } from '../utils/format';

export function SingleChoiceGroup({ title, options, value, onChange }: { title: string; options: MenuOption[]; value?: string; onChange: (value: string) => void }) {
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium text-slate-700">{title}</div>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => {
          const selected = value === option.label;
          return (
            <button key={option.id} onClick={() => onChange(option.label)} className={`rounded-2xl border px-3 py-3 text-left ${selected ? 'border-slate-900 bg-slate-900 text-white' : 'bg-white'}`}>
              <div className="font-medium">{option.label}</div>
              <div className={`text-sm ${selected ? 'text-slate-200' : 'text-slate-500'}`}>{option.priceDelta > 0 ? `+${rub(option.priceDelta)}` : 'Без доплаты'}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function MultiChoiceGroup({ title, options, value, onChange }: { title: string; options: MenuOption[]; value: string[]; onChange: (values: string[]) => void }) {
  const toggle = (label: string) => onChange(value.includes(label) ? value.filter((v) => v !== label) : [...value, label]);
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium text-slate-700">{title}</div>
      <div className="grid gap-2">
        {options.map((option) => {
          const selected = value.includes(option.label);
          return (
            <button key={option.id} onClick={() => toggle(option.label)} className={`rounded-2xl border px-3 py-3 text-left ${selected ? 'border-slate-900 bg-slate-900 text-white' : 'bg-white'}`}>
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{option.label}</span>
                <span className={`text-sm ${selected ? 'text-slate-200' : 'text-slate-500'}`}>+{rub(option.priceDelta)}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
