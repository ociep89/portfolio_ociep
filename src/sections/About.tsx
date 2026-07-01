import { SectionWrapper } from "@/components/SectionWrapper"
import { AnimatedSection } from "@/components/AnimatedSection"

const MILESTONES = [
  { title: "Grafika Komputerowa", description: "Wykształcenie artystyczne, eye for detail" },
  { title: "Freelance Designer", description: "UI/UX, identyfikacja wizualna" },
  { title: "Python & Trading", description: "Wejście w świat algorytmów i rynków" },
  { title: "AI/ML Engineering", description: "Modele predykcyjne, data pipelines" },
  { title: "Full Stack Dev", description: "Kompletne systemy end-to-end" },
]

const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <AnimatedSection>
          <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">01 / O MNIE</p>
          <h2 className="font-display text-cozy-cream text-4xl md:text-5xl mb-8 leading-tight">
            Od płótna do pipeline'ów
          </h2>
          <div className="space-y-4 text-lg">
            <p className="text-cozy-stone">
              Szkoła graficzna nauczyła mnie, że dobry design to nie tylko estetyka —
              to rozwiązywanie problemów. To samo tyczy się kodu.
            </p>
            <p className="text-cozy-stone">
              Po latach w świecie wizualnym przeszedłem na drugą stronę: buduję systemy
              tradingowe oparte na ML, automatyzuję workflow i tworzę narzędzia,
              które łączą kreatywność z matematyką.
            </p>
            <p className="text-cozy-cream font-medium italic">
              Moja supermoc? Potrafię patrzeć na kod jak na kompozycję wizualną — z harmonią, balansem i dbałością o detale.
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
