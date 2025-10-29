import React, { useState } from 'react';
import { cx, useDark, paletteFor } from '../theme';
import { Input, Button } from './controls';

export const Badge: React.FC<{ tone?: string; children: React.ReactNode }> = ({ tone = 'neutral', children }) => {
  const dark = useDark();
  const t = paletteFor(tone, dark);
  return <span className={cx('text-xs px-2 py-[2px] border rounded-[3px]', t.border, t.bg, t.text)}>{children}</span>;
};

export const Status: React.FC<{ value: string; tone?: string }> = ({ value, tone = 'neutral' }) => <Badge tone={tone}>{value}</Badge>;

export const Table: React.FC<{ columns: Array<{ key: string; label: React.ReactNode; render?: (row: any) => React.ReactNode }>; rows: any[] }> = ({ columns, rows }) => {
  const dark = useDark();
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className={cx('text-left border-b', dark ? 'border-neutral-700' : 'border-neutral-300')}>
          {columns.map((c) => (<th key={c.key} className="py-1 text-sm font-normal">{c.label}</th>))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={cx('border-b', dark ? 'border-neutral-800 hover:bg-neutral-900/60' : 'border-neutral-200 hover:bg-neutral-100')}>
            {columns.map((c) => (<td key={c.key} className="py-1 text-sm align-top">{typeof c.render === 'function' ? c.render(row) : (row as any)[c.key]}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const InlineEdit: React.FC<{ value: string; onChange?: (v: string) => void; placeholder?: string }> = ({ value, onChange, placeholder = '' }) => {
  const dark = useDark();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  return (
    <div className="inline-block">
      {editing ? (
        <form
          onSubmit={(e) => { e.preventDefault(); onChange?.(draft); setEditing(false); }}
          className="inline-flex items-center gap-2"
        >
          <Input autoFocus value={draft} onChange={(e) => setDraft((e.target as HTMLInputElement).value)} />
          <Button variant="solid" type="submit">save</Button>
          <Button onClick={() => { setDraft(value); setEditing(false); }}>cancel</Button>
        </form>
      ) : (
        <button className="underline-offset-2 hover:underline" onClick={() => setEditing(true)}>
          {value || <span className={cx(dark ? 'text-neutral-400' : 'text-neutral-500')}>{placeholder}</span>}
        </button>
      )}
    </div>
  );
};

export const Swatch: React.FC<{ name: string; tone: string }> = ({ name, tone }) => {
  const dark = useDark();
  const t = paletteFor(tone, dark);
  return (
    <div className={cx('flex items-center gap-3 p-2 border rounded-[3px]', dark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-200 bg-white')}>
      <div className={cx('w-10 h-6 border rounded-[3px]', t.border, t.bg)} />
      <div className="text-sm">
        <div className="font-semibold">{name}</div>
        <div className={cx('text-neutral-600', dark && 'text-neutral-400')}>{t.bg.replace('bg-', '')} / {t.border.replace('border-', '')} / {t.text.replace('text-', '')}</div>
      </div>
    </div>
  );
};
