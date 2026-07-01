import { Palette, Code2, Database, TrendingUp, Brain, Workflow } from "lucide-react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { CustomCard, CustomCardHeader, CustomCardContent } from "@/components/ui/CustomCard"
import { CustomBadge } from "@/components/ui/CustomBadge"
import { AnimatedSection } from "@/components/AnimatedSection"

const SKILL_CATEGORIES = [
  { title: "Design & Creative", icon: Palette, skills: ["Figma", "Photoshop", "Illustrator", "UI/UX", "Typography", "Color Theory"] },
  { title: "Frontend", icon: Code2, skills: ["React", "TypeScript", "Tailwind CSS", "Vite", "HTML/CSS", "Responsive"] },
  { title: "Backend & Data", icon: Database, skills: ["Python", "Node.js", "PostgreSQL", "Supabase", "REST APIs", "WebSocket"] },
  { title: "Trading & Finance", icon: TrendingUp, skills: ["MQL5", "Technical Analysis", "Risk Management", "Backtesting"] },
  { title: "AI / Machine Learning", icon: Brain, skills: ["TensorFlow", "Scikit-learn", "Pandas", "NumPy", "Feature Engineering"] },
  { title: "Automation & DevOps", icon: Workflow, skills: ["Docker", "GitHub Actions", "CI/CD", "VPS", "Scraping"] },
]

const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <AnimatedSection className="text-center">
        <p className="text-cozy-copper uppercase tracking-wider mb-4 text-sm font-medium">02 / ARSENAŁ</p>
        <h2 className="font-display text-cozy-cream text-4xl md:text-5xl">Narzędzia mojego rzemiosła</h2>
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
