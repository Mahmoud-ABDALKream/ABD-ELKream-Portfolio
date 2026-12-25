import { CV_URL, EMAIL } from '@/lib/identity';

const nav = [
  { href: '#findings', label: 'Findings' },
  { href: '#results', label: 'Results' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  return (
    <header className="doc flex items-center justify-between gap-6 py-5">
      <a
        href="#top"
        className="text-[0.95rem] font-bold tracking-tight"
        aria-label="Mahmoud ABD ELKream, back to top"
      >
        M. ABD ELKream
      </a>
      <div className="flex items-center gap-7">
        <nav aria-label="Sections" className="hidden items-center gap-6 text-[0.95rem] md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="link">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${EMAIL}`}
          className="rounded-sm bg-ink px-4 py-2 text-[0.9rem] font-semibold text-paper transition-colors hover:bg-signal"
        >
          Email me
        </a>
        {CV_URL ? (
          <a href={CV_URL} className="link hidden text-[0.9rem] font-semibold sm:inline">
            CV
          </a>
        ) : null}
      </div>
    </header>
  );
}
