import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "#hero", label: "Start" },
  { href: "#projects", label: "Projekty" },
  { href: "#about", label: "O mnie" },
  { href: "#contact", label: "Kontakt" },
]

const Navigation = () => {
  const [active, setActive] = useState("#hero")
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sections = links.map(({ href }) => document.getElementById(href.slice(1)))
    let frame = 0

    const update = () => {
      frame = 0
      const { scrollHeight } = document.documentElement
      const range = scrollHeight - window.innerHeight
      const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`
      setScrolled(window.scrollY > 24)
      const current = sections.reduce((visible, section, index) => (
        section && section.getBoundingClientRect().top <= 148 ? index : visible
      ), 0)
      setActive(links[ratio >= 0.995 ? links.length - 1 : current].href)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const desktop = window.matchMedia("(min-width: 768px)")
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileOpen(false)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(document.documentElement)
    window.addEventListener("scroll", schedule, { passive: true })
    desktop.addEventListener("change", closeOnDesktop)
    update()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      desktop.removeEventListener("change", closeOnDesktop)
    }
  }, [])

  return (
    <header
      className="site-header fixed inset-x-0 top-0 z-50"
      data-scrolled={scrolled}
      data-menu-open={mobileOpen}
      onBlur={(event) => {
        if (mobileOpen && !event.currentTarget.contains(event.relatedTarget)) {
          setMobileOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          setMobileOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="site-progress" aria-hidden="true"><div ref={progress} /></div>

      <nav className="site-shell site-nav" aria-label="Nawigacja główna">
        <a href="#hero" className="site-nav-home" aria-label="Jakub Ociepa, strona główna" onClick={() => setMobileOpen(false)}>
          Jakub Ociepa
        </a>
        <button
          ref={menuButton}
          type="button"
          className="site-nav-toggle md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={mobileOpen}
          aria-controls="site-nav-links"
        >
          {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <ul className={cn("site-nav-links", !mobileOpen && "hidden md:flex")} id="site-nav-links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} aria-current={active === href ? "location" : undefined} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export { Navigation }
