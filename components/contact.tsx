"use client"

import { useState } from "react"
import { Mail, Linkedin, Github } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const { ref, isVisible } = useScrollAnimation()

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section ref={ref} id="contact" className={`py-20 md:py-32 fade-in-up ${isVisible ? "visible" : ""}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground">
            I'm interested in healthcare solutions, e-commerce projects, and innovative digital products. Get in touch!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Connect With Me</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@shahdodo.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition"
                >
                  <Mail size={20} />
                  <span>mahmoudabdelkreambusiness@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mahmoud-ahmed-abdelkream/"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/Mahmoud-ABDALKream"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-xl p-8">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary/5 border border-border rounded-lg focus:outline-none focus:border-accent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-primary/5 border border-border rounded-lg focus:outline-none focus:border-accent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-2 bg-primary/5 border border-border rounded-lg focus:outline-none focus:border-accent resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90 transition"
            >
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
