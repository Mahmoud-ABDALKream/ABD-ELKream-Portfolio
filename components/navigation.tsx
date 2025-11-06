"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-mono text-lg sm:text-xl font-bold text-accent truncate">
            {"ABD ELKream"}
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-6 lg:gap-8">
            <Link href="#about" className="text-xs lg:text-sm text-muted-foreground hover:text-foreground transition">
              About
            </Link>
            <Link
              href="#projects"
              className="text-xs lg:text-sm text-muted-foreground hover:text-foreground transition"
            >
              Projects
            </Link>
            <Link
              href="#case-studies"
              className="text-xs lg:text-sm text-muted-foreground hover:text-foreground transition"
            >
              Case Studies
            </Link>
            <Link href="#blog" className="text-xs lg:text-sm text-muted-foreground hover:text-foreground transition">
              Blog
            </Link>
            <Link href="#contact" className="text-xs lg:text-sm text-muted-foreground hover:text-foreground transition">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3 bg-background/95 rounded-b-lg">
            <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2">
              About
            </Link>
            <Link href="#projects" className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2">
              Projects
            </Link>
            <Link
              href="#case-studies"
              className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2"
            >
              Case Studies
            </Link>
            <Link href="#blog" className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2">
              Blog
            </Link>
            <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition px-4 py-2">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
