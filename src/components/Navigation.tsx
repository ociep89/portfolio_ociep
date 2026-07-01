import { useEffect, useRef, useState } from "react"
import { X, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "#hero", label: "Start" },
  { href: "#about", label: "O mnie" },
  { href: "#skills", label: "Umiejętności" },
  { href: "#projects", label: "Projekty" },
  { href: "#contact", label: "Kontakt" },
]

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ticking = useRef(false)

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight
          setScrolled(scrollY > 50)
          setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0)
          ticking.current = false
        })
        ticking.current = true
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const handleLinkClick = (href: string) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-cozy-border/30">
        <div
          className="h-full bg-gradient-to-r from-cozy-gold to-cozy-amber transition-none"
          style={{ width: `${scrollProgress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* Navbar */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "flex items-center justify-between",
          "px-6 md:px-12 h-16",
          "transition-all duration-300 ease-in-out",
          scrolled
            ? "bg-cozy-bg/80 backdrop-blur-xl border-b border-cozy-border/50 shadow-lg"
            : "bg-gradient-to-b from-cozy-bg/80 to-transparent"
        )}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            handleLinkClick("#hero")
          }}
          aria-label="Jakub Ociepa - Strona główna"
          className="font-display text-cozy-gold text-lg font-semibold tracking-tight hover:text-cozy-amber transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold rounded"
        >
          Jakub Ociepa
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.href)
                }}
                className="text-cozy-stone hover:text-cozy-cream text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold rounded px-1"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-button"
          className="md:hidden text-cozy-stone hover:text-cozy-cream transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold rounded p-1"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Sheet */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="absolute inset-0 bg-cozy-bg/70 backdrop-blur-sm" />
          <div
            id="mobile-navigation"
            className="absolute top-16 right-0 bottom-0 w-64 bg-cozy-bg-secondary border-l border-cozy-border p-8 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.href)
                }}
                className="text-cozy-stone hover:text-cozy-cream text-base font-medium transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold rounded px-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export { Navigation }
