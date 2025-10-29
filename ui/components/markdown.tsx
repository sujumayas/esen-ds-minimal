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

export const CodeBlock: React.FC<{ code?: string; language?: string }> = ({ code = '' }) => {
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
