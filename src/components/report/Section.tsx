import type { ReactNode } from 'react';

export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="section">
      <div className="md:sticky md:top-8 md:self-start">
        <h2 id={headingId} className="text-2xl font-bold tracking-tight">
          {title}
        </h2>
        {intro ? <p className="mt-2 max-w-[18rem] text-[0.95rem] leading-6 text-ink-2">{intro}</p> : null}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
