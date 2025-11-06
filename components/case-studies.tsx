"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function CaseStudies() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="case-studies"
      className={`py-16 sm:py-20 md:py-32 bg-primary/5 fade-in-up ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Case Studies</h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            In-depth analysis of competitions and projects I've worked on.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {[
            {
              title: "Aqua Flow — Smart Energy Conversion System",
              year: "2024",
              description:
                "Developed an innovative system that converts gasoline-powered generators into solar-driven units designed for industrial use. The project aims to reduce electricity costs, lower emissions, and promote sustainable energy in factories through a hybrid solar-battery solution.",
              results: [
                "Finalist – Fanni Mobtaker 2024",
                "Featured on ON TV & Al-Hayat TV",
                "Renewable Energy & IoT Innovation",
              ],
            },
            {
              title: "IEEE YESIST12 (Malaysia Finals)",
              year: "2025",
              description:
                "Represented Egypt internationally in the special track competition focused on tech-driven social impact. Mentored other teams and contributed to sustainable innovation proposals.",
              results: ["Top 1000 Worldwide", "Mentor & Special Track Participant", "Global Finalist"],
            },
            {
              title: "IEEE YESIST12 (Tunisia Finals)",
              year: "2024",
              description:
                "Competed in the 2023 edition, designing a tech-based prototype that addressed real-world challenges through teamwork and advanced programming.",
              results: ["5th Place in Egypt", "Top 1000 Worldwide", "International Finalist"],
            },
            {
              title: "iSchool Startup Teens Competition",
              year: "2025",
              description:
                "Co-founded Medoniq, a healthcare startup idea focusing on medical data management and accessibility. Won the Promising Startup Award and pitched at the British University in Egypt.",
              results: ["Promising Startup Award", "1st Place Overall", "Entrepreneurship & UI/UX Design"],
            },
            {
              title: "ECPC – Egyptian Collegiate Programming Contest",
              year: "2023–2025",
              description:
                "Participated three consecutive times in Egypt's most competitive programming contest, solving algorithmic challenges under time pressure.",
              results: ["Top 9 in Egypt", "Competitive Programming", "Algorithm Optimization"],
            },
            {
              title: "Intel ISEF & ISF Competitions",
              year: "2023–2025",
              description:
                "Represented Egypt in multiple international science and engineering fairs, showcasing innovation and technical problem-solving on a global stage.",
              results: ["ISEF & ISF Finalist", "STEM Innovation", "National Representation"],
            },
            {
              title: "WorldSkills Egypt",
              year: "2023–2024",
              description:
                "Selected twice to represent WE Schools in the national technology and design competition, highlighting leadership and technical excellence.",
              results: ["National Representative", "Front-End Development", "UI/UX Skills"],
            },
            {
              title: "EduTech & Innovation Exhibitions",
              year: "2023–2025",
              description:
                "Presented innovative tech projects and prototypes at national education and technology events, focusing on usability, sustainability, and digital transformation.",
              results: ["Public Presentation", "Innovation Showcase", "Product Design"],
            },
          ].map((study, index) => (
            <div key={index} className="border-l-2 border-accent pl-4 sm:pl-8 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-2 sm:mb-3">
                <h3 className="text-lg sm:text-2xl font-bold">{study.title}</h3>
                <span className="text-accent font-mono text-sm sm:text-base">{study.year}</span>
              </div>
              <p className="text-muted-foreground mb-3 sm:mb-4 text-sm sm:text-base">{study.description}</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {study.results.map((result) => (
                  <span key={result} className="text-xs sm:text-sm px-3 py-1 bg-accent/10 text-accent rounded-full">
                    {result}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
