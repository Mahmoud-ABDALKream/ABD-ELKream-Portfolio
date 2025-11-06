"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const articles = [
  {
    id: "aura",
    title: "AURA (Aqua Flow) – Smart Water Control System",
    excerpt:
      "An innovative IoT-based system that redefines how households and businesses manage water with real-time flow monitoring, temperature control, and mobile automation.",
    category: "IoT | Sustainability",
    date: "2024",
  },
  {
    id: "medoniq",
    title: "Medoniq",
    excerpt:
      "A cloud-based digital health platform designed to streamline communication between doctors and patients, centralizing medical records, appointments, and consultations.",
    category: "HealthTech | Startup",
    date: "2025",
  },
  {
    id: "cascade",
    title: "Cascade – Hybrid Renewable Energy System",
    excerpt:
      "An applied solution that converts existing generator setups into hybrid renewable systems, combining solar and wind energy with smart battery storage and IoT control.",
    category: "Innovation | IoT",
    date: "Jun 2024",
  },
]

export default function Blog() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section
      ref={ref}
      id="blog"
      className={`py-16 sm:py-20 md:py-32 bg-primary/5 fade-in-up ${isVisible ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Latest Articles</h2>
          <div className="space-y-3 sm:space-y-4">
            <p className="text-base sm:text-lg text-muted-foreground">
              A selection of my most impactful work — where technology, creativity, and purpose meet.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground">
              Each article has its own dedicated page that tells the full story behind its idea, development, and
              results.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((article) => (
            <Link href={`/blog/${article.id}`} key={article.id}>
              <div className="group bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-8 hover:border-accent/50 transition-all duration-300 cursor-pointer h-full flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-4">
                  <span className="text-xs font-mono text-accent uppercase tracking-widest">{article.category}</span>
                  <span className="text-xs text-muted-foreground">{article.date}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-accent transition">
                  {article.title}
                </h3>

                <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed flex-grow">
                  {article.excerpt}
                </p>

                <div className="flex items-center text-accent text-xs sm:text-sm font-medium group-hover:gap-2 transition-all">
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
