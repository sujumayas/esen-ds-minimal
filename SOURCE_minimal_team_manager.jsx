// ─────────────────────────────────────────────────────────────
// Minimal Team Manager UI — Packaged Folder
// Files below are concatenated for preview. Copy into your project
// preserving paths. All components are dark/light aware without
// Tailwind `dark:` dependency. 3px radius on buttons/badges/sections.
// ─────────────────────────────────────────────────────────────

// ===========================
// File: ui/theme.ts
// ===========================
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeValue = {
  dark: boolean;
  setDark: React.Dispatch<React.SetStateAction<boolean>>;
};

const ThemeCtx = createContext<ThemeValue | null>(null);
export const useTheme = () => {
  const ctx = useContext(ThemeCtx);
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>');
  return ctx;
};
export const useDark = () => useTheme().dark;
export const cx = (...arr: Array<string | false | null | undefined>) => arr.filter(Boolean).join(' ');

export const ThemeProvider: React.FC<{ children: React.ReactNode }>
  = ({ children }) => {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  const value = useMemo(() => ({ dark, setDark }), [dark]);
  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
};

// Palettes (light/dark)
export const PALETTE_LIGHT = {
  neutral: { bg: 'bg-neutral-50', border: 'border-neutral-300', text: 'text-neutral-700' },
  info:    { bg: 'bg-sky-50',     border: 'border-sky-300',     text: 'text-sky-800' },
  success: { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800' },
  warning: { bg: 'bg-amber-50',   border: 'border-amber-300',   text: 'text-amber-800' },
  danger:  { bg: 'bg-rose-50',    border: 'border-rose-300',    text: 'text-rose-800' },
  note:    { bg: 'bg-stone-50',   border: 'border-stone-300',   text: 'text-stone-700' },
} as const;
export const PALETTE_DARK = {
  neutral: { bg: 'bg-neutral-900', border: 'border-neutral-700', text: 'text-neutral-200' },
  info:    { bg: 'bg-sky-900/30',     border: 'border-sky-700',     text: 'text-sky-200' },
  success: { bg: 'bg-emerald-900/30', border: 'border-emerald-700', text: 'text-emerald-200' },
  warning: { bg: 'bg-amber-900/30',   border: 'border-amber-700',   text: 'text-amber-200' },
  danger:  { bg: 'bg-rose-900/30',    border: 'border-rose-700',    text: 'text-rose-200' },
  note:    { bg: 'bg-stone-900/30',   border: 'border-stone-700',   text: 'text-stone-200' },
} as const;
export const paletteFor = (tone: keyof typeof PALETTE_LIGHT | string, dark: boolean) => (dark ? (PALETTE_DARK as any) : (PALETTE_LIGHT as any))[tone] || (dark ? PALETTE_DARK.neutral : PALETTE_LIGHT.neutral);

// Status → tone helper (kept + tested)
export const statusToTone = (status?: string) => {
  if (!status) return 'neutral';
  const s = String(status).toLowerCase();
  if (s === 'in progress') return 'info';
  if (s === 'planned') return 'note';
  if (s === 'in review') return 'warning';
  if (s === 'done') return 'success';
  if (s === 'blocked') return 'danger';
  return 'neutral';
};

// Lightweight runtime tests (do not remove; add more as you expand)
(() => {
  try {
    console.assert(statusToTone('in progress') === 'info', 'in progress → info');
    console.assert(statusToTone('planned') === 'note', 'planned → note');
    console.assert(statusToTone('in review') === 'warning', 'in review → warning');
    console.assert(statusToTone('done') === 'success', 'done → success');
    console.assert(statusToTone('blocked') === 'danger', 'blocked → danger');
    console.assert(statusToTone('') === 'neutral', 'empty → neutral');
  } catch (e) {
    console.error('statusToTone tests failed:', e);
  }
})();

// ===========================
// File: ui/components/layout.tsx
// ===========================
import React from 'react';
import { cx, useDark } from '../theme';

export const Page: React.FC<{ children: React.ReactNode }>=({ children })=>{
  const dark = useDark();
  return (
    <div className={cx('min-h-screen font-mono p-8', dark ? 'bg-neutral-950 text-neutral-100' : 'bg-neutral-50 text-neutral-800')}>{children}</div>
  );
};

export const PageHeader: React.FC<{ title: React.ReactNode; subtitle?: React.ReactNode; right?: React.ReactNode }>=({ title, subtitle, right })=>{
  const dark = useDark();
  return (
    <header className="mb-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className={cx('text-3xl pb-2 border-b', dark ? 'border-neutral-700' : 'border-neutral-400')}>{title}</h1>
        {right}
      </div>
      {subtitle ? (<p className={cx('mt-2 text-sm', dark ? 'text-neutral-400' : 'text-neutral-600')}>{subtitle}</p>) : null}
    </header>
  );
};

export const Section: React.FC<{ title: React.ReactNode; children: React.ReactNode }>=({ title, children })=>{
  const dark = useDark();
  return (
    <section className={cx('mb-10 p-4 rounded-[3px] border', dark ? 'bg-neutral-900 border-neutral-700' : 'bg-white border-neutral-200')}>
      <h2 className={cx('text-xl mb-2 pb-1 border-b', dark ? 'border-neutral-700' : 'border-neutral-300')}>{title}</h2>
      {children}
    </section>
  );
};

export const Divider: React.FC = () => {
  const dark = useDark();
  return <hr className={cx('my-4', dark ? 'border-neutral-700' : 'border-neutral-200')} />;
};

// ===========================
// File: ui/components/controls.tsx
// ===========================
import React from 'react';
import { cx, useDark } from '../theme';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'ghost' | 'solid' }>
= ({ children, variant = 'ghost', className = '', ...props }) => {
  const dark = useDark();
  const base = cx('inline-block px-3 py-1 text-sm border select-none rounded-[3px]', dark ? 'border-neutral-700 hover:bg-neutral-800 active:bg-neutral-700' : 'border-neutral-300 hover:bg-neutral-100 active:bg-neutral-200');
  const ghost = 'bg-transparent';
  const solid = dark ? 'bg-neutral-800 hover:bg-neutral-700' : 'bg-neutral-100 hover:bg-neutral-200';
  const styles = variant === 'solid' ? cx(base, solid) : cx(base, ghost);
  return <button className={cx(styles, className)} {...props}>{children}</button>;
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className = '', ...props }) => {
  const dark = useDark();
  return <input {...props} className={cx('px-2 py-1 text-sm focus:outline-none focus:ring-0', dark ? 'border border-neutral-700 bg-neutral-900 text-neutral-100 focus:border-neutral-500' : 'border border-neutral-300 bg-white text-neutral-800 focus:border-neutral-500', className)} />;
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { options?: Array<string | {label: string; value: string}> }>
= ({ className = '', options = [], ...props }) => {
  const dark = useDark();
  return (
    <select {...props} className={cx('px-2 py-1 text-sm focus:outline-none focus:ring-0', dark ? 'border border-neutral-700 bg-neutral-900 text-neutral-100 focus:border-neutral-500' : 'border border-neutral-300 bg-white text-neutral-800 focus:border-neutral-500', className)}>
      {options.map((o) => <option key={(o as any).value ?? o as string} value={(o as any).value ?? o as string}>{(o as any).label ?? o as string}</option>)}
    </select>
  );
};

export const Checkbox: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: React.ReactNode }>
= ({ label, ...props }) => {
  const dark = useDark();
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <input type="checkbox" className={cx('border', dark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white')} {...props} />
      {label ? <span>{label}</span> : null}
    </label>
  );
};

export const Toolbar: React.FC<{ children: React.ReactNode }>=({ children })=>{
  const dark = useDark();
  return <div className={cx('flex flex-wrap items-center gap-2 p-2 border rounded-[3px]', dark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white')}>{children}</div>;
};

// ===========================
// File: ui/components/data.tsx
// ===========================
import React, { useState } from 'react';
import { cx, useDark, paletteFor } from '../theme';
import { Input, Button } from './controls';

export const Badge: React.FC<{ tone?: string; children: React.ReactNode }>=({ tone = 'neutral', children })=>{
  const dark = useDark();
  const t = paletteFor(tone, dark);
  return <span className={cx('text-xs px-2 py-[2px] border rounded-[3px]', t.border, t.bg, t.text)}>{children}</span>;
};

export const Status: React.FC<{ value: string; tone?: string }> = ({ value, tone = 'neutral' }) => <Badge tone={tone}>{value}</Badge>;

export const Table: React.FC<{ columns: Array<{ key: string; label: React.ReactNode; render?: (row: any) => React.ReactNode }>; rows: any[] }>
= ({ columns, rows }) => {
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

export const InlineEdit: React.FC<{ value: string; onChange?: (v: string) => void; placeholder?: string }>
= ({ value, onChange, placeholder = '' }) => {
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

export const Swatch: React.FC<{ name: string; tone: string }>=({ name, tone })=>{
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

// ===========================
// File: ui/components/markdown.tsx
// ===========================
import React from 'react';
import { cx, useDark } from '../theme';

const scale = { h1: 'text-3xl', h2: 'text-2xl', h3: 'text-xl', h4: 'text-lg', h5: 'text-base', h6: 'text-sm' } as const;
export const H1: React.FC<{children: React.ReactNode}> = ({ children }) => <h1 className={cx(scale.h1, 'pb-2 border-b')}>{children}</h1>;
export const H2: React.FC<{children: React.ReactNode}> = ({ children }) => <h2 className={cx(scale.h2, 'pb-1 border-b mt-6')}>{children}</h2>;
export const H3: React.FC<{children: React.ReactNode}> = ({ children }) => <h3 className={cx(scale.h3, 'mt-4')}>{children}</h3>;
export const H4: React.FC<{children: React.ReactNode}> = ({ children }) => <h4 className={cx(scale.h4, 'mt-3')}>{children}</h4>;
export const H5: React.FC<{children: React.ReactNode}> = ({ children }) => <h5 className={cx(scale.h5, 'mt-2')}>{children}</h5>;
export const H6: React.FC<{children: React.ReactNode}> = ({ children }) => <h6 className={cx(scale.h6, 'mt-2 uppercase tracking-wide')}>{children}</h6>;

export const Quote: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const dark = useDark();
  return <blockquote className={cx('pl-3 border-l-2 italic my-3', dark ? 'border-neutral-700 text-neutral-300' : 'border-neutral-300 text-neutral-700')}>{children}</blockquote>;
};

export const InlineCode: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const dark = useDark();
  return <code className={cx('px-1 py-[1px] text-[0.9em] rounded-[3px] border', dark ? 'bg-neutral-900 border-neutral-700 text-neutral-200' : 'bg-neutral-50 border-neutral-300 text-neutral-800')}>{children}</code>;
};

export const CodeBlock: React.FC<{ code?: string; language?: string }>
= ({ code = '', language = '' }) => {
  const dark = useDark();
  return (
    <pre className={cx('p-3 overflow-x-auto rounded-[3px] border text-sm leading-relaxed', dark ? 'bg-neutral-900 border-neutral-700 text-neutral-100' : 'bg-neutral-50 border-neutral-300 text-neutral-800')}>
      <code className="whitespace-pre">{code}</code>
    </pre>
  );
};

export const Highlight: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const dark = useDark();
  return <mark className={cx('px-1 rounded-[3px]', dark ? 'bg-amber-900/40 text-amber-100' : 'bg-amber-100 text-amber-900')}>{children}</mark>;
};

export const HR: React.FC = () => {
  const dark = useDark();
  return <hr className={cx('my-4', dark ? 'border-neutral-700' : 'border-neutral-200')} />;
};

// ===========================
// File: ui/index.ts (barrel)
// ===========================
export * from './theme';
export * from './components/layout';
export * from './components/controls';
export * from './components/data';
export * from './components/markdown';

// ─────────────────────────────────────────────────────────────
// Below is an optional demo App showcasing the library. You can
// remove it when importing the UI into your project.
// ─────────────────────────────────────────────────────────────

// ===========================
// File: demo/App.tsx (optional)
// ===========================
import React, { useState } from 'react';
import { ThemeProvider, useTheme, Page, PageHeader, Section, Toolbar, Input, Select, Checkbox, Button, Table, Badge, Status, Swatch, H1, H2, H3, H4, H5, H6, Quote, InlineCode, CodeBlock, Highlight, HR, statusToTone } from '../ui';

const demoProjects = [
  { name: 'Unified Backend (Asterion)', status: 'In Progress', lead: 'María' },
  { name: 'Vivanda App Migration', status: 'Planned', lead: 'Carlos' },
  { name: 'AI Knowledge Base', status: 'In Review', lead: 'Esen' },
];
const demoTeam = [
  { name: 'María', role: 'Tech Lead', focus: 'Backend' },
  { name: 'Carlos', role: 'Frontend Dev', focus: 'React / Next.js' },
  { name: 'Lucía', role: 'Product Owner', focus: 'E-commerce' },
];

const ComponentsPage: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const columns = [
    { key: 'name', label: 'Project' },
    { key: 'status', label: 'Status', render: (r: any) => (<Status value={r.status} tone={statusToTone(r.status)} />) },
    { key: 'lead', label: 'Lead' },
  ];
  const filtered = demoProjects.filter((p) => [p.name, p.status, p.lead].join(' ').toLowerCase().includes(query.toLowerCase()) && (filter === 'all' || p.status.toLowerCase() === filter));

  return (
    <Page>
      <PageHeader title="Components" subtitle="Monospace primitives for minimal apps" />
      <Section title="Markdown — Titles">
        <H1>H1. Project Handbook</H1>
        <H2>H2. Getting Started</H2>
        <H3>H3. Setup</H3>
        <H4>H4. Notes</H4>
        <H5>H5. Footnotes</H5>
        <H6>H6. Meta</H6>
      </Section>

      <Section title="Markdown — Quotes">
        <Quote>Design is a conversation between clarity and constraint.</Quote>
        <Quote>Move slowly, observe, then optimize.</Quote>
      </Section>

      <Section title="Markdown — Code">
        <p className="text-sm mb-2">Inline code: <InlineCode>npm run dev</InlineCode> then open <InlineCode>localhost:3000</InlineCode>.</p>
        <CodeBlock language="ts" code={`// fetch projects\nasync function list() {\n  const res = await fetch('/api/projects');\n  return res.json();\n}`} />
      </Section>

      <Section title="Markdown — Highlight">
        <p className="text-sm">Use <Highlight>highlights</Highlight> to draw attention without breaking minimalism.</p>
      </Section>

      <Section title="Colors & Badges">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          <Swatch name="Neutral" tone="neutral" />
          <Swatch name="Info" tone="info" />
          <Swatch name="Success" tone="success" />
          <Swatch name="Warning" tone="warning" />
          <Swatch name="Danger" tone="danger" />
          <Swatch name="Note" tone="note" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">neutral</Badge>
          <Badge tone="info">info</Badge>
          <Badge tone="success">success</Badge>
          <Badge tone="warning">warning</Badge>
          <Badge tone="danger">danger</Badge>
          <Badge tone="note">note</Badge>
        </div>
      </Section>

      <Section title="Buttons, Inputs, Selects & Tags (Forms)">
        <Toolbar>
          <Input value={query} onChange={(e) => setQuery((e.target as HTMLInputElement).value)} placeholder="type to filter" />
          <Select value={filter} onChange={(e) => setFilter((e.target as HTMLSelectElement).value)} options={[{label:'all', value:'all'}, {label:'in progress', value:'in progress'}, {label:'planned', value:'planned'}, {label:'in review', value:'in review'}]} />
          <Checkbox label="include archived" />
          <Button variant="solid">new</Button>
          <Button>export</Button>
        </Toolbar>
      </Section>

      <Section title="Table — Projects">
        <Table columns={columns} rows={filtered} />
      </Section>

      <Section title="Table — Team">
        <Table columns={[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }, { key: 'focus', label: 'Focus' }]} rows={demoTeam} />
      </Section>
    </Page>
  );
};

const HeaderBar: React.FC = () => {
  const { dark, setDark } = useTheme();
  const TabBtn: React.FC<{ active?: boolean }> = ({ active, children }) => (
    <button className={cx('px-3 py-1 text-sm border rounded-[3px]', dark ? 'border-neutral-700' : 'border-neutral-300', active ? (dark ? 'bg-neutral-800' : 'bg-neutral-100') : (dark ? 'bg-neutral-900 hover:bg-neutral-800' : 'bg-white hover:bg-neutral-50'))}>{children}</button>
  );
  return (
    <div className={cx('p-3 flex flex-wrap items-center gap-2 sticky top-0 border-b', dark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white')}>
      <TabBtn active>Components</TabBtn>
      <div className="ml-auto" />
      <button className={cx('px-3 py-1 text-sm border rounded-[3px]', dark ? 'border-neutral-700' : 'border-neutral-300')} onClick={() => setDark((d) => !d)}>{dark ? 'light mode' : 'dark mode'}</button>
    </div>
  );
};

export const DemoApp: React.FC = () => (
  <ThemeProvider>
    <HeaderBar />
    <ComponentsPage />
  </ThemeProvider>
);

// ===========================
// Usage in your app (example)
// ===========================
// import { ThemeProvider } from './ui';
// function AppRoot() {
//   return (
//     <ThemeProvider>
//       {/* your routes/pages using components from `ui` */}
//     </ThemeProvider>
//   );
// }
