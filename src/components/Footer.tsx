import { ArrowUp } from "lucide-react"

const Footer = () => (
  <footer className="border-t border-cozy-border/60">
    <div className="site-shell flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-cozy-stone">
      <p>© {new Date().getFullYear()} Jakub Ociepa</p>
      <a href="#hero" className="inline-flex items-center gap-2 rounded hover:text-cozy-gold">
        Wróć na górę <ArrowUp size={15} aria-hidden="true" />
      </a>
    </div>
  </footer>
)

export { Footer }
