import React, { useState } from 'react';
import { ThemeProvider, useTheme, Page, PageHeader, Section, Toolbar, Input, Select, Checkbox, Button, Table, Badge, Status, Swatch, H1, H2, H3, H4, H5, H6, Quote, InlineCode, CodeBlock, Highlight, statusToTone, cx, useDark } from '../ui';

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
  const dark2 = useDark();
  const TabBtn: React.FC<{ active?: boolean; children: React.ReactNode }> = ({ active, children }) => (
    <button className={cx('px-3 py-1 text-sm border rounded-[3px]', dark2 ? 'border-neutral-700' : 'border-neutral-300', active ? (dark2 ? 'bg-neutral-800' : 'bg-neutral-100') : (dark2 ? 'bg-neutral-900 hover:bg-neutral-800' : 'bg-white hover:bg-neutral-50'))}>{children}</button>
  );
  return (
    <div className={cx('p-3 flex flex-wrap items-center gap-2 sticky top-0 border-b', dark2 ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white')}>
      <TabBtn active>Components</TabBtn>
      <div className="ml-auto" />
      <button className={cx('px-3 py-1 text-sm border rounded-[3px]', dark2 ? 'border-neutral-700' : 'border-neutral-300')} onClick={() => setDark((d) => !d)}>{dark ? 'light mode' : 'dark mode'}</button>
    </div>
  );
};

export const DemoApp: React.FC = () => (
  <ThemeProvider>
    <HeaderBar />
    <ComponentsPage />
  </ThemeProvider>
);
