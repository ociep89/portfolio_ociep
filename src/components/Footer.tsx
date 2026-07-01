import { Github } from "lucide-react"
import { cn } from "@/lib/utils"

interface FooterProps {
  className?: string
}

const Footer = ({ className }: FooterProps) => {
  const year = new Date().getFullYear()

  return (
    <footer
      className={cn(
        "w-full border-t border-cozy-border",
        "py-8",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-cozy-muted text-sm">
          © {year} Jakub Ociepa. Zbudowane z{" "}
          <span className="text-cozy-gold" aria-label="pasją">
            ♥
          </span>{" "}
          i pasją.
        </p>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex items-center gap-2 text-cozy-muted hover:text-cozy-cream text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold rounded px-1"
        >
          <Github size={16} />
          <span>GitHub</span>
        </a>
      </div>
    </footer>
  )
}

export { Footer }
