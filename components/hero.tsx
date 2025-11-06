"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(/placeholder.svg?height=1080&width=1920&query=artistic classical painting renaissance art)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left side - Bold headline */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <p className="text-accent text-xs sm:text-sm font-mono tracking-widest uppercase mb-4 sm:mb-6 opacity-80">
                Creative
              </p>
              {/* Responsive hero heading - scales from 5xl on mobile to 8xl on desktop */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight sm:leading-none text-balance text-white tracking-tighter">
                Mahmoud
                <br />
                <span className="text-accent">ABD</span>
                <br />
                ELKREAM
              </h1>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-lg sm:text-2xl md:text-3xl font-bold text-white">
                Front-End Developer & Product Designer
              </p>
            </div>
          </div>

          {/* Right side - Description and CTA */}
          <div className="space-y-6 sm:space-y-8 lg:pl-8 mt-8 lg:mt-0">
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/90 max-w-md">
              I craft intuitive digital experiences by combining creative design with robust engineering. Specializing
              in React, UI/UX design, and building scalable solutions for modern businesses across tech, healthcare, and
              e-commerce.
            </p>

            <div className="flex gap-3 sm:gap-4 flex-wrap pt-2 sm:pt-4">
              <Link
                href="#projects"
                className="px-6 sm:px-8 py-2.5 sm:py-3 bg-accent text-accent-foreground text-sm sm:text-base font-bold rounded-lg hover:bg-accent/90 transition-all duration-300 hover:scale-105"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-accent/40 text-white text-sm sm:text-base font-bold rounded-lg hover:border-accent hover:bg-white/5 transition-all duration-300"
              >
                Contact Me
              </Link>
            </div>

            <p className="text-xs sm:text-sm text-accent font-mono pt-4 sm:pt-6 opacity-80">
              ✦ Available for freelance & full-time work
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {mounted && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      )}
    </section>
  )
}
