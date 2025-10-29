# Esen Design System - Minimal

A minimal, monospace design system for React + TypeScript applications with dark/light mode support and Tailwind CSS styling.

## Features

- **Dark/Light mode** - Built-in theme switching with localStorage persistence
- **Monospace aesthetic** - Clean, minimal design with consistent typography
- **Full TypeScript support** - Type-safe components
- **Modular architecture** - Import only what you need
- **Tailwind CSS** - Utility-first styling with 3px border radius
- **Zero dark: prefix** - Theme-aware components without Tailwind's dark mode utilities

## Project Structure

```
esen-ds-minimal/
├── ui/                      # Design system library
│   ├── theme.tsx           # Theme provider, dark mode, palettes
│   ├── index.ts            # Barrel export
│   └── components/
│       ├── layout.tsx      # Page, PageHeader, Section, Divider
│       ├── controls.tsx    # Button, Input, Select, Checkbox, Toolbar
│       ├── data.tsx        # Badge, Status, Table, InlineEdit, Swatch
│       └── markdown.tsx    # H1-H6, Quote, InlineCode, CodeBlock, Highlight
├── demo/                    # Demo application
│   └── App.tsx
├── src/                     # Entry point
│   ├── index.tsx
│   └── index.css
└── index.html
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

### Basic Setup

Wrap your app with `ThemeProvider`:

```tsx
import { ThemeProvider } from './ui';

function App() {
  return (
    <ThemeProvider>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### Layout Components

```tsx
import { Page, PageHeader, Section } from './ui';

function MyPage() {
  return (
    <Page>
      <PageHeader
        title="My Page"
        subtitle="Page description"
        right={<button>Action</button>}
      />
      <Section title="Section Title">
        Content goes here
      </Section>
    </Page>
  );
}
```

### Form Controls

```tsx
import { Button, Input, Select, Checkbox, Toolbar } from './ui';

function MyForm() {
  return (
    <Toolbar>
      <Input placeholder="Search..." />
      <Select options={['Option 1', 'Option 2']} />
      <Checkbox label="Include archived" />
      <Button variant="solid">Submit</Button>
      <Button>Cancel</Button>
    </Toolbar>
  );
}
```

### Data Display

```tsx
import { Table, Badge, Status, statusToTone } from './ui';

const columns = [
  { key: 'name', label: 'Name' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => <Status value={row.status} tone={statusToTone(row.status)} />
  }
];

const rows = [
  { name: 'Project 1', status: 'In Progress' },
  { name: 'Project 2', status: 'Done' }
];

<Table columns={columns} rows={rows} />
```

### Markdown Components

```tsx
import { H1, H2, H3, Quote, InlineCode, CodeBlock, Highlight } from './ui';

<H1>Main Title</H1>
<H2>Section Title</H2>
<Quote>Design is a conversation between clarity and constraint.</Quote>
<p>Run <InlineCode>npm install</InlineCode> to get started.</p>
<CodeBlock code={`const greeting = "Hello World";`} />
<p>This is <Highlight>important</Highlight>.</p>
```

### Theme Utilities

```tsx
import { useTheme, useDark, cx } from './ui';

function MyComponent() {
  const { dark, setDark } = useTheme();
  // or just: const dark = useDark();

  return (
    <button onClick={() => setDark(!dark)}>
      {dark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
```

### Color Palettes

Available tones: `neutral`, `info`, `success`, `warning`, `danger`, `note`

Status mapping:
- `"In Progress"` → `info` (blue)
- `"Planned"` → `note` (stone)
- `"In Review"` → `warning` (amber)
- `"Done"` → `success` (green)
- `"Blocked"` → `danger` (red)

```tsx
import { Badge, statusToTone } from './ui';

<Badge tone="info">Info</Badge>
<Badge tone="success">Success</Badge>
<Badge tone="warning">Warning</Badge>
<Badge tone="danger">Danger</Badge>
<Badge tone={statusToTone('In Progress')}>In Progress</Badge>
```

## Component Reference

### Layout
- `Page` - Full page container with dark/light styling
- `PageHeader` - Page title with optional subtitle and right content
- `Section` - Content section with title and border
- `Divider` - Horizontal rule

### Controls
- `Button` - Button with `ghost` (default) or `solid` variants
- `Input` - Text input field
- `Select` - Dropdown select with options
- `Checkbox` - Checkbox with optional label
- `Toolbar` - Horizontal container for form controls

### Data
- `Badge` - Colored label with tone support
- `Status` - Badge specifically for status display
- `Table` - Data table with custom renderers
- `InlineEdit` - Editable text field
- `Swatch` - Color palette preview

### Markdown
- `H1`, `H2`, `H3`, `H4`, `H5`, `H6` - Headings
- `Quote` - Blockquote with border
- `InlineCode` - Inline code snippet
- `CodeBlock` - Multi-line code block
- `Highlight` - Highlighted text
- `HR` - Horizontal rule

## Reusing Components in Other Projects

To use this design system in another project:

1. **Copy the `ui/` folder** to your project
2. **Install dependencies**:
   ```bash
   npm install react react-dom
   npm install -D tailwindcss postcss autoprefixer
   ```
3. **Configure Tailwind** - Include `ui/` in your `tailwind.config.js`:
   ```js
   content: [
     "./src/**/*.{js,ts,jsx,tsx}",
     "./ui/**/*.{js,ts,jsx,tsx}",  // Add this line
   ]
   ```
4. **Import and use**:
   ```tsx
   import { ThemeProvider, Button, Page } from './ui';
   ```

## Development

- Built with **Vite** for fast development
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React 18** with modern hooks

## License

MIT
