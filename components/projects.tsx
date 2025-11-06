"use client"

import { ExternalLink, ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import Link from "next/link"

const projects = [
  {
    id: "tedx-dokki-youth",
    title: "TEDx Dokki Youth Platform",
    description:
      "Complete UI/UX design for official digital event platform — ticket purchasing, team dashboard, and help center.",
    category: "design",
    tags: ["Figma", "UI/UX", "Design System", "Team Leadership"],
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Portfolio%20mockup-QfWX9tx6Manc2wtnVxyfs1SyxauPvz.png",
    slug: "tedx-dokki-youth",
    featured: true,
  },
  {
    id: "weflex",
    title: "WEflex – Streaming Experience Redefined",
    description:
      "Netflix-inspired streaming web platform with cinematic UI, movie browsing, trailers, and smooth hover interactions.",
    category: "development",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Next.js"],
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portfolio-mockup-laptop%202-cpB72b1OtNPnFJ9dMlBIAaN7bUcJ7O.jpg",
    slug: "weflex",
  },
  {
    id: "medoniq",
    title: "Medoniq – Digital Healthcare Platform",
    description:
      "Full-stack web application for family health management with medication tracking, secure health records, and provider communication.",
    category: "development",
    tags: ["React", "Next.js", "Tailwind CSS", "Firebase"],
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portfolio-mockup-laptop%203-9uVHlvSqBtYymW7mHyyKAelonapDGa.png",
    slug: "medoniq",
  },
  {
    id: "medoniq-design",
    title: "Medoniq – Smart Health Companion App",
    description:
      "Mobile app UI/UX design for family-centered healthcare management with intuitive medication tracking, secure health records storage, and doctor connectivity.",
    category: "design",
    tags: ["Figma", "UI/UX", "Mobile Design", "Healthcare", "Design System"],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Medoniq%20app-6nfxBBFTkIPXeg9C4iyoLgWwUusAn5.png",
    slug: "medoniq-design",
  },
  {
    id: "healthtrack",
    title: "HealthTrack – Wellness Companion App",
    description:
      "UI/UX design for a digital wellness app combining health tracking, habit monitoring, and fitness coaching with light and dark mode system.",
    category: "design",
    tags: ["Figma", "Framer", "UI/UX", "Design System"],
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/portfolio-mockup-laptop%2020-8G2GQYcZFEXAeJJ2aqpfZLjvPd0Ev2.jpg",
    slug: "healthtrack",
  },
  {
    id: "serinia",
    title: "Serinia – Fashion E-commerce Platform",
    description:
      "Modern Arabic RTL fashion e-commerce website with dual-themed design, product filtering, and localized shopping experience for women and men.",
    category: "design",
    tags: ["Figma", "UI/UX", "RTL Design", "E-commerce", "Arabic"],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/serinia-nMP1yC0c4AObUI9h2q5SQRLcpwna2Z.png",
    slug: "serinia",
  },
  {
    id: "ieee-eui-sb-design",
    title: "IEEE EUI SB – High Board Page UI/UX Design",
    description:
      "Professional UI/UX design for IEEE EUI Student Branch leadership showcase page — featuring interactive team member profiles, organizational hierarchy, and responsive design system.",
    category: "design",
    tags: ["Figma", "UI/UX", "Design System", "Team Hierarchy"],
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IEEE%20EUI%20SB-9qnQ7TbC2rmrTkUV3TPiI4KMT20pPc.png",
    slug: "ieee-eui-sb-design",
  },
]

const featuredProject = projects.find((p) => p.featured)
const otherProjects = projects.filter((p) => !p.featured)

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="projects" className={`py-20 md:py-32 fade-in-up ${isVisible ? "visible" : ""}`} ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">
            A curated selection of my UI/UX design and web development work showcasing creativity and technical
            expertise.
          </p>
        </div>

        {featuredProject && (
          <Link
            href={`/projects/${featuredProject.slug}`}
            className="group mb-12 sm:mb-16 block rounded-lg sm:rounded-xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-64 sm:min-h-96">
              {/* Image */}
              <div className="relative h-48 sm:h-64 md:h-full overflow-hidden bg-primary/10">
                <img
                  src={featuredProject.image || "/placeholder.svg"}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-center bg-card">
                <span className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full font-medium capitalize w-fit mb-3 sm:mb-4">
                  {featuredProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">{featuredProject.title}</h3>
                <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                  {featuredProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-primary/10 text-foreground rounded border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-accent group-hover:gap-4 transition-all">
                  <span className="text-sm font-medium">View Full Project</span>
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          </Link>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {otherProjects.map((project, index) => (
            <Link
              key={index}
              href={`/projects/${project.slug}`}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent/50 transition-all duration-300"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden bg-primary/10">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <div className="p-4 sm:p-5 space-y-2 sm:space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold leading-tight flex-1">{project.title}</h3>
                  <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded font-medium capitalize whitespace-nowrap">
                    {project.category}
                  </span>
                </div>
                <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2">{project.description}</p>

                <div className="flex items-center gap-2 text-accent text-sm font-medium pt-2">
                  <ExternalLink size={16} />
                  <span>View Details</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
