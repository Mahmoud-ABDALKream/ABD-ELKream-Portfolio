import SiteHeader from '@/components/report/SiteHeader';
import Summary from '@/components/report/Summary';
import Findings from '@/components/report/Findings';
import AlsoBuilt from '@/components/report/AlsoBuilt';
import { Results, Timeline, Recommendations, Tools } from '@/components/report/Sections';
import Contact, { Footer } from '@/components/report/Contact';

export default function Home() {
  return (
    <>
      <a
        href="#findings"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to the findings
      </a>
      <SiteHeader />
      <main>
        <Summary />
        <div className="doc">
          <Findings />
          <AlsoBuilt />
          <Results />
          <Timeline />
          <Recommendations />
          <Tools />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
