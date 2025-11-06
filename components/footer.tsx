export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-primary/5 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="text-center sm:text-left">
            <p className="text-muted-foreground text-xs sm:text-sm">Mahmoud ABD ELKREAM © {currentYear}</p>
            <p className="text-muted-foreground text-xs mt-1">
              Front-End Developer & Product Designer from Alexandria, Egypt
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center sm:justify-end">
            <a href="#" className="text-muted-foreground hover:text-accent transition text-xs sm:text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition text-xs sm:text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition text-xs sm:text-sm">
              Sitemap
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-muted-foreground text-xs">Built with Next.js, React, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
