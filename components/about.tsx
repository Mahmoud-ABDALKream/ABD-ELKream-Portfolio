"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function About() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="about"
      className={`py-16 sm:py-20 md:py-32 bg-primary/5 fade-in-up ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">About Me</h2>
            <div className="space-y-3 sm:space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
              <p>
                I'm Mahmoud ABD ELKream, an IT student at Borg El Arab University of Technology in Alexandria, Egypt. As
                a passionate Front-End Developer and Product Designer, I combine creativity and technical expertise to
                craft seamless digital experiences.
              </p>
              <p>
                My journey began with freelance work on Upwork and Freelancer.com, where I built and designed websites
                for clients in different fields. Over the years, I've gained hands-on experience through internships in
                Artificial Intelligence and Full-Stack Development, along with practical work in WordPress, UI/UX
                design, and React-based applications.
              </p>
              <p>
                I've developed several projects that reflect my interests in technology and innovation — from smart
                energy solutions and school management systems to data-driven dashboards and interactive web apps that
                improve efficiency and user engagement.
              </p>
              <p>
                I'm passionate about using design and code to solve real problems, whether in education, healthcare, or
                business, and I'm always exploring new ways to make digital products more impactful and human-centered.
              </p>
            </div>
          </div>

          <div className="w-full bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xs sm:text-sm font-mono text-accent uppercase tracking-widest mb-2 sm:mb-3">
                Core Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {["React", "Node.js", "Laravel", "TypeScript", "Tailwind CSS", "UI/UX Design", "Figma"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 text-foreground text-xs sm:text-sm rounded-full border border-border/50"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-mono text-accent uppercase tracking-widest mb-2 sm:mb-3">
                Experience
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>• Co-Founder and UI/UX Designer — XOperations (2025–present)</li>
                <li>
                  • Volunteer UI/UX Designer leader & Front-End dev leader — TEDx Dokki Youth (Mar 2025 – Aug 2025)
                </li>
                <li>{"• Volunteer UI/UX Designer & Full-Stack dev — IEEE EUI SB\n(Feb 2025 – Sept 2025)"}</li>
                <li>• Freelance Programmer & Web Developer — Upwork (Jun 2021 – May 2024)</li>
                <li>• WordPress Developer — Freelancer.com (Jan 2022 – Mar 2024)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-mono text-accent uppercase tracking-widest mb-2 sm:mb-3">
                Location
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">Alexandria, Egypt</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
