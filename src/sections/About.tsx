import { SectionWrapper } from "@/components/SectionWrapper"
import { AnimatedSection } from "@/components/AnimatedSection"

const MILESTONES = [
  { title: "Grafika komputerowa", description: "Wykształcenie i praca z narzędziami cyfrowymi" },
  { title: "Programowanie", description: "Python, aplikacje webowe i automatyzacja" },
  { title: "Trading algorytmiczny", description: "Strategie, analiza danych i systemy tradingowe" },
  { title: "AI i machine learning", description: "Modele, eksperymenty i przetwarzanie danych" },
  { title: "Cyberbezpieczeństwo", description: "Nowy obszar nauki i praktycznych projektów" },
]

const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <AnimatedSection>
          <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">01 / O MNIE</p>
          <h2 className="font-display text-cozy-cream text-4xl md:text-5xl mb-8 leading-tight">
            Buduję. Analizuję. Zabezpieczam.
          </h2>
          <div className="space-y-4 text-lg">
            <p className="text-cozy-stone">
              Mam wykształcenie z grafiki komputerowej, ale zawodowo bliżej mi do
              technologii: programowania, danych i tworzenia użytecznych narzędzi.
            </p>
            <p className="text-cozy-stone">
              Tworzę projekty związane z tradingiem algorytmicznym, AI i automatyzacją.
              Ostatnio rozwijam też umiejętności w cyberbezpieczeństwie — uczę się,
              jak wykrywać zagrożenia i lepiej chronić systemy.
            </p>
            <p className="text-cozy-cream font-medium italic">
              Lubię rozumieć, jak systemy działają — i gdzie mogą zawieść.
            </p>
          </div>
        </AnimatedSection>

        <div className="relative pl-6 md:pl-8 py-4">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-cozy-border" />
          <div className="space-y-8">
            {MILESTONES.map((milestone, index) => (
              <AnimatedSection key={index} delay={index + 1} className="relative">
                <div className="absolute left-[-24px] md:left-[-32px] top-1.5 w-3 h-3 rounded-full bg-cozy-gold transform -translate-x-1/2" />
                <h3 className="text-cozy-cream font-semibold text-lg mb-1">{milestone.title}</h3>
                <p className="text-cozy-muted text-sm">{milestone.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export { About }
