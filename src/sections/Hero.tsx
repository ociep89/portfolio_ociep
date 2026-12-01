import { ArrowDown, Play, Pause } from "lucide-react"

interface HeroProps {
  motionEnabled: boolean
  onToggleMotion: () => void
}

const Hero = ({ motionEnabled, onToggleMotion }: HeroProps) => (
  <section id="hero" className="opening" aria-labelledby="opening-title">
    <div className="opening-light" aria-hidden="true">
      <img src="/images/hero-bg.png" alt="" fetchPriority="high" width="1024" height="1024" />
    </div>

    <div className="opening-flare" aria-hidden="true" />

    <div className="site-shell opening-inner">
      <div className="opening-copy">
        <p className="opening-intro">Portfolio deweloperskie</p>
        <h1 id="opening-title" className="opening-name">
          <span>Jakub</span>{" "}
          <span>Ociepa</span>
        </h1>
        <p className="opening-description">
          Buduję systemy tradingowe, lokalne aplikacje AI i automatyzacje łączące narzędzia.
        </p>

        <div className="opening-actions">
          <a className="site-action site-action--gold" href="#projects">
            Zobacz projekty <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="site-action site-action--text" href="#contact">Kontakt</a>
        </div>

        <div className="opening-motion">
          <button type="button" className="opening-motion-toggle" onClick={onToggleMotion}>
            {motionEnabled ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {motionEnabled ? "Wyłącz animacje" : "Włącz animacje"}
          </button>
        </div>
      </div>
    </div>
  </section>
)

export { Hero }
