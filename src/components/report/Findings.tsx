import Image from 'next/image';
import Section from './Section';
import { findings, type Finding } from '@/data/report';
import { projects } from '@/data/projects';

function CaseDetails({ finding }: { finding: Finding }) {
  const project = finding.caseTitle ? projects.find((p) => p.title === finding.caseTitle) : undefined;
  const why = project?.why ?? finding.detail?.why;
  const features = project?.keyFeatures ?? finding.detail?.features ?? [];
  const audience = project?.audience;
  const stack = project?.techStack ?? [];

  if (!why && features.length === 0) return null;

  return (
    <details className="case mt-7 border-t border-rule pt-5">
      <summary>Read the full case</summary>
      <div className="mt-5 grid gap-6 text-[0.98rem] leading-[1.65]">
        {why ? (
          <div>
            <h4 className="mb-1 font-bold">Why I built it</h4>
            <p className="text-ink-2">{why}</p>
          </div>
        ) : null}
        {audience ? (
          <div>
            <h4 className="mb-1 font-bold">Who it serves</h4>
            <p className="text-ink-2">{audience}</p>
          </div>
        ) : null}
        {features.length > 0 ? (
          <div>
            <h4 className="mb-1 font-bold">What is in it</h4>
            <ul className="list-disc space-y-1 pl-5 text-ink-2 marker:text-signal">
              {features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {stack.length > 0 ? (
          <div>
            <h4 className="mb-1 font-bold">Built with</h4>
            <p className="mono text-[0.88rem] leading-6 text-ink-2">{stack.join(', ')}</p>
          </div>
        ) : null}
      </div>
    </details>
  );
}

function FindingItem({ finding, first }: { finding: Finding; first: boolean }) {
  return (
    <article
      aria-labelledby={`${finding.id}-title`}
      className={`grid gap-8 py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 ${
        first ? 'pt-0' : 'border-t border-rule'
      }`}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="mono text-[0.85rem] font-medium text-signal">{finding.id}</span>
          <span className="mono text-[0.85rem] text-ink-2">{finding.status}</span>
        </div>
        <h3 id={`${finding.id}-title`} className="mt-1 text-[clamp(1.9rem,3.6vw,2.6rem)] font-bold leading-[1.05] tracking-tight">
          {finding.name}
        </h3>

        <p className="figure mt-6 text-[clamp(3rem,6vw,4.75rem)]">{finding.figure}</p>
        <p className="mt-2 max-w-[16rem] text-[0.98rem] font-semibold leading-snug">{finding.figureLabel}</p>

        {finding.image ? (
          <div className="mt-6 overflow-hidden rounded-sm border border-ink/25 bg-panel">
            <Image
              src={finding.image}
              alt={finding.imageAlt ?? ''}
              width={1440}
              height={900}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        ) : null}
      </div>

      <div className="min-w-0">
        <dl className="space-y-6 text-[1.02rem] leading-[1.65]">
          <div>
            <dt className="mono mb-1 text-[0.8rem] text-ink-2">Problem</dt>
            <dd>{finding.problem}</dd>
          </div>
          <div>
            <dt className="mono mb-1 text-[0.8rem] text-ink-2">What I did</dt>
            <dd>{finding.did}</dd>
          </div>
          <div>
            <dt className="mono mb-1 text-[0.8rem] text-signal">Result</dt>
            <dd className="font-semibold">{finding.result}</dd>
          </div>
        </dl>

        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem] font-semibold">
          {finding.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="link">
              {link.label}
            </a>
          ))}
        </p>

        <CaseDetails finding={finding} />
      </div>
    </article>
  );
}

export default function Findings() {
  return (
    <Section
      id="findings"
      title="Findings"
      intro="Six things I built. Each one has the problem, what I did, and a result you can check."
    >
      <div>
        {findings.map((finding, i) => (
          <FindingItem key={finding.id} finding={finding} first={i === 0} />
        ))}
      </div>
    </Section>
  );
}
