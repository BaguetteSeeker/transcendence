import type { ReactNode } from 'react';
import { LEGAL_LAST_UPDATED } from '@/lib/legal';

export type LegalSection = { id: string; title: string; content: ReactNode };

type LegalPageProps = { title: string; intro: ReactNode; sections: LegalSection[] };

/** Layout shared by the legal pages: title, table of contents, numbered sections. */
export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <div className="grid gap-10 pb-16 lg:grid-cols-[14rem_1fr]">
      <nav aria-labelledby="toc-title" className="lg:sticky lg:top-4 lg:self-start">
        <h2 id="toc-title" className="mb-3 text-caption font-semibold uppercase tracking-wide text-ink-500">
          On this page
        </h2>
        <ol className="space-y-1.5 text-body">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-ink-600 hover:text-brand-700 hover:underline">
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="min-w-0 max-w-prose space-y-8">
        <header className="space-y-3">
          <h1>{title}</h1>
          <p className="text-caption text-ink-500">Last updated: {LEGAL_LAST_UPDATED}</p>
          <div className="space-y-3 text-lead text-ink-700">{intro}</div>
        </header>

        {sections.map((s, i) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-4 space-y-3">
            <h2 id={`${s.id}-title`} className="text-h3">
              {i + 1}. {s.title}
            </h2>
            <div className="legal-content space-y-3 text-body text-ink-800">{s.content}</div>
          </section>
        ))}
      </article>
    </div>
  );
}
