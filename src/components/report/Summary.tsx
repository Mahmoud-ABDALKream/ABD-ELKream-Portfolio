import Image from 'next/image';
import { CURRENT_ROLE, CV_URL, EMAIL, NAME } from '@/lib/identity';
import { summaryLedger } from '@/data/report';
import SecureCodeLogo from '@/components/portfolio/SecureCodeLogo';

export default function Summary() {
  return (
    <section
      id="top"
      aria-labelledby="summary-heading"
      className="doc grid gap-12 border-t-2 border-ink pb-16 pt-10 md:pb-24 md:pt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <Image
            src="/projects/profile-photo.png"
            alt="Portrait of Mahmoud ABD ELKream"
            width={72}
            height={72}
            priority
            className="h-[4.5rem] w-[4.5rem] rounded-sm border-2 border-ink object-cover object-[center_20%]"
          />
          <p className="text-[0.95rem] leading-5 text-ink-2">
            Alexandria, Egypt
            <br />
            IT student, Borg El Arab University of Technology
          </p>
        </div>

        <h1
          id="summary-heading"
          className="mt-8 text-[clamp(2.7rem,7.2vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.045em]"
        >
          <span className="block whitespace-nowrap">{NAME.split(' ')[0]}</span>
          <span className="block whitespace-nowrap">{NAME.split(' ').slice(1).join(' ')}</span>
        </h1>

        <p className="mt-6 flex items-center gap-2.5 text-lg font-semibold leading-snug">
          <SecureCodeLogo size={22} />
          <span>{CURRENT_ROLE}</span>
        </p>

        <p className="mt-5 max-w-[34rem] text-[1.075rem] leading-[1.7] text-ink-2">
          I design and ship products that people use. I started freelancing at 16. Today I build SecureCode full time, and
          Prepify, the exam platform I made for my university, has more than 1,000 students on it.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-sm bg-signal px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-ink"
          >
            Email me
          </a>
          {CV_URL ? (
            <a href={CV_URL} className="link text-base font-semibold">
              Download CV
            </a>
          ) : (
            <a href="#findings" className="link text-base font-semibold">
              Read the findings
            </a>
          )}
        </div>
      </div>

      <div className="min-w-0 self-end">
        <p className="mono mb-2 text-[0.8rem] text-ink-2">Summary of results</p>
        <ul className="border-t-2 border-ink">
          {summaryLedger.map((row, i) => (
            <li
              key={row.label}
              style={{ ['--i' as string]: i }}
              className="ledger-row grid grid-cols-[7.75rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-rule py-4 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-x-5 sm:py-5"
            >
              <span className="figure text-[clamp(1.9rem,3.6vw,2.75rem)]">{row.figure}</span>
              <span>
                <span className="block text-[1.05rem] font-bold leading-tight">{row.label}</span>
                <span className="mt-1 block text-[0.92rem] leading-5 text-ink-2">{row.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
