import Section from './Section';
import { alsoBuilt } from '@/data/report';

export default function AlsoBuilt() {
  return (
    <Section
      id="also-built"
      title="Also built"
      intro="Design cases and smaller builds that have no single headline number."
    >
      <ul className="border-t border-rule">
        {alsoBuilt.map((item) => (
          <li
            key={item.name}
            className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6"
          >
            <span className="font-bold">
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="link">
                  {item.name}
                </a>
              ) : (
                item.name
              )}
            </span>
            <span className="text-ink-2">{item.line}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
