import { Bot, LayoutDashboard, GitBranch, Cpu } from "lucide-react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { ProjectCard } from "@/components/ProjectCard"
import { AnimatedSection } from "@/components/AnimatedSection"
import { siteData } from "@/data/siteData"

const iconMap = {
  Bot: Bot,
  LayoutDashboard: LayoutDashboard,
  GitBranch: GitBranch,
  Cpu: Cpu,
} as const

const Projects = () => {
  const { projects } = siteData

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
        {projects.map((project, idx) => (
          <AnimatedSection key={idx} delay={(idx % 2) + 1}>
            <ProjectCard
              title={project.title}
              description={project.description}
              stats={project.stats}
              tech={project.tech}
              github={project.github}
              live={project.live}
              icon={iconMap[project.icon as keyof typeof iconMap]}
              image={project.image}
            />
          </AnimatedSection>
        ))}
      </div>
    </SectionWrapper>
  )
}

export { Projects }