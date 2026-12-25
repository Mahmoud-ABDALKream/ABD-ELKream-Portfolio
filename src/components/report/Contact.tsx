import Section from './Section';
import CopyEmail from './CopyEmail';
import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, NAME, SECURECODE_URL } from '@/lib/identity';

export default function Contact() {
  return (
    <Section id="contact" title="Contact" intro="Open to internships, research, collaborations and university applications.">
      <a
        href={`mailto:${EMAIL}`}
        className="link block break-all text-[clamp(1.35rem,3.6vw,2.6rem)] font-bold leading-tight tracking-tight"
      >
        {EMAIL}
      </a>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <CopyEmail email={EMAIL} />
        {CV_URL ? (
          <a href={CV_URL} className="rounded-sm bg-signal px-5 py-2.5 text-[0.95rem] font-semibold text-white hover:bg-ink">
            Download CV
          </a>
        ) : null}
      </div>

      <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem] font-semibold">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link">
          GitHub
        </a>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link">
          LinkedIn
        </a>
        <a href={SECURECODE_URL} target="_blank" rel="noopener noreferrer" className="link">
          SecureCode
        </a>
      </p>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="doc border-t-2 border-ink py-8 text-[0.9rem] text-ink-2">
      <p>
        {NAME}, Alexandria, Egypt. {new Date().getFullYear()}.
      </p>
    </footer>
  );
}
