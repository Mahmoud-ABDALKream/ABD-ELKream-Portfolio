import Section from './Section';
import { results, timeline, next } from '@/data/report';
import { stack } from '@/data/stack';

export function Results() {
  return (
    <Section id="results" title="Verified results" intro="Competitions and awards, with the year and the placing.">
      <div className="border-t border-rule">
        {results.map((r) => (
          <div
            key={`${r.year}-${r.event}`}
            className="grid gap-x-6 gap-y-0.5 border-b border-rule py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)_minmax(0,1.2fr)]"
          >
            <span className="mono text-[0.88rem] text-ink-2 sm:pt-0.5">{r.year}</span>
            <span className="font-bold">{r.event}</span>
            <span className="text-ink-2">{r.result}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Timeline() {
  return (
    <Section id="timeline" title="Timeline" intro="Four stops between 2021 and today.">
      <ol className="border-t border-rule">
        {timeline.map((t) => (
          <li
            key={t.year}
            className="grid gap-x-6 gap-y-1 border-b border-rule py-6 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
          >
            <span className="figure text-[1.9rem]">{t.year}</span>
            <div>
              <h3 className="text-xl font-bold leading-tight">{t.title}</h3>
              <p className="mt-1.5 max-w-[40rem] text-ink-2">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Recommendations() {
  return (
    <Section id="recommendations" title="Recommendations" intro="Where I want to work next.">
      <div className="border-t border-rule">
        {next.map((n) => (
          <div key={n.title} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-6">
            <h3 className="font-bold">{n.title}</h3>
            <p className="text-ink-2">{n.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Tools() {
  return (
    <Section id="tools" title="Tools" intro="What I use to build and ship.">
      <dl className="border-t border-rule">
        {stack.map((g) => (
          <div key={g.group} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
            <dt className="font-bold">{g.group}</dt>
            <dd className="text-ink-2">{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
