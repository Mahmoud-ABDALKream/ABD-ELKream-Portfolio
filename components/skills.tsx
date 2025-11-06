"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation()

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
    },
    {
      title: "Backend & Databases",
      skills: ["MySQL", "Laravel", "Node.js", "Python", "REST APIs", "Git","Postman"],
    },
    {
      title: "Design & UX",
      skills: ["Figma", "UI Design", "UX Research", "Prototyping", "Wireframing", "Design Systems"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git & GitHub", "WordPress", "VS Code", "Stripe", "Vercel", "Jira"],
    },
  ]

  return (
    <section ref={ref} className={`py-20 md:py-32 fade-in-up ${isVisible ? "visible" : ""}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground">A comprehensive overview of my technical expertise and tools.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-8">
              <h3 className="text-xl font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-foreground rounded-lg border border-border/50 hover:border-accent/50 transition text-sm font-medium"
                  >
                    {skill}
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
