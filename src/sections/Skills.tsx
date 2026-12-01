import { Code2, Database, TrendingUp, Brain, Workflow, ShieldCheck } from "lucide-react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { CustomCard, CustomCardHeader, CustomCardContent } from "@/components/ui/CustomCard"
import { CustomBadge } from "@/components/ui/CustomBadge"
import { AnimatedSection } from "@/components/AnimatedSection"

const SKILL_CATEGORIES = [
  { title: "Trading i analiza rynku", icon: TrendingUp, skills: ["MT5 / MQL5", "NASDAQ (USTEC)", "Scoring rynku", "Zarządzanie ryzykiem", "Dane i telemetria"] },
  { title: "Python i automatyzacja", icon: Code2, skills: ["Python", "Automatyzacja workflow", "n8n", "IMAP / Gmail", "Integracje API"] },
  { title: "AI i machine learning", icon: Brain, skills: ["Scikit-learn", "Feature engineering", "Modele predykcyjne", "LLM API", "Whisper / TTS"] },
  { title: "Aplikacje i narzędzia", icon: Database, skills: ["React", "TypeScript", "Rust / Tauri", "FastAPI", "SQLite / FTS5"] },
  { title: "Linux i infrastruktura", icon: Workflow, skills: ["Linux", "Oracle Cloud VPS", "WSL", "WebSocket", "Monitoring systemów"] },
  { title: "Cyberbezpieczeństwo · w nauce", icon: ShieldCheck, skills: ["PortSwigger labs", "TryHackMe", "Web security", "HTTP i kontrola dostępu", "MITRE ATT&CK", "Splunk basics"] },
]

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <AnimatedSection className="text-center">
        <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">02 / ARSENAŁ</p>
        <h2 className="font-display text-cozy-cream text-4xl md:text-5xl">Technologie i obszary, w których buduję</h2>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = category.icon
          return (
            <AnimatedSection key={idx} delay={(idx % 3) + 1} className="h-full">
              <CustomCard className="group h-full">
                <CustomCardHeader>
                  <Icon className="w-8 h-8 text-cozy-gold mb-4 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="font-semibold text-cozy-cream text-lg mb-3">{category.title}</h3>
                </CustomCardHeader>
                <CustomCardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <CustomBadge key={sIdx} variant="outline">{skill}</CustomBadge>
                    ))}
                  </div>
                </CustomCardContent>
              </CustomCard>
            </AnimatedSection>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export { Skills }
