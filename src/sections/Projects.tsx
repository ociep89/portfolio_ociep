import { Bot, LayoutDashboard, GitBranch, Cpu } from "lucide-react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { ProjectCard } from "@/components/ProjectCard"
import { AnimatedSection } from "@/components/AnimatedSection"

const PROJECTS = [
  {
    title: "GoldDigger v8.1",
    description: "Zaawansowany system tradingowy oparty na uczeniu maszynowym. Analizuje ponad 200 wskaźników technicznych, otwiera pozycje z dokładnością 94%. Pracuje autonomicznie 24/5.",
    stats: [{ value: "+15%", label: "miesięczny zwrot" }, { value: "200+", label: "wskaźniki" }, { value: "99.7%", label: "uptime" }],
    tech: ["Python", "MQL5", "TensorFlow", "PostgreSQL"], github: "#", live: "#", icon: Bot,
    image: "/images/project-golddigger.png"
  },
  {
    title: "Trading Dashboard",
    description: "Realtime dashboard do monitorowania strategii tradingowych. WebSocket live data, interaktywne wykresy PnL.",
    stats: [{ value: "<100ms", label: "latency" }, { value: "Realtime", label: "data" }, { value: "Dark UI", label: "design" }],
    tech: ["React", "TypeScript", "Tailwind", "WebSocket"], github: "#", icon: LayoutDashboard,
    image: "/images/project-dashboard.png"
  },
  {
    title: "Automation Pipeline",
    description: "Kompleksowy system automatyzacji workflow. Od zbierania danych, przez preprocessing, po deployment modeli.",
    stats: [{ value: "20h+", label: "oszczędność/tydz." }, { value: "100%", label: "automatyzacja" }],
    tech: ["Python", "Docker", "GitHub Actions"], github: "#", icon: GitBranch
  },
  {
    title: "ML Prediction Engine",
    description: "Silnik predykcyjny do analizy trendów rynkowych. Ensemble methods z online learning.",
    stats: [{ value: "94%", label: "accuracy" }, { value: "Online", label: "learning" }],
    tech: ["Python", "Scikit-learn", "Pandas"], github: "#", icon: Cpu
  }
]

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <AnimatedSection className="mb-16">
        <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">03 / REALIZACJE</p>
        <h2 className="font-display text-cozy-cream text-4xl md:text-5xl mb-6">Projekty, które żyją</h2>
        <p className="text-cozy-stone max-w-2xl text-lg">
          Każdy z tych projektów działa w produkcji. Nie są to tutorialowe
          todo-appki — to systemy, które zarabiają, optymalizują i uczą się.
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 gap-8">
        {PROJECTS.map((project, idx) => (
          <AnimatedSection key={idx} delay={(idx % 2) + 1}>
            <ProjectCard {...project} />
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  )
}

export { Projects }
