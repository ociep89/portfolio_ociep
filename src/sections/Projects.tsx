import { ArrowDown, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react"
import { useState } from "react"
import { SectionWrapper } from "@/components/SectionWrapper"
import { siteData, type Project } from "@/data/siteData"
import "./Projects.css"

type FeaturedProject = Extract<Project, { image: string }>

const TechList = ({ tech }: { tech: Project["tech"] }) => (
  <ul className="work-tech" role="list" aria-label="Technologie">
    {tech.map((technology) => <li key={technology}>{technology}</li>)}
  </ul>
)

const ProjectLinks = ({ github, live }: Pick<Project, "github" | "live">) => (
  (github || live) && (
    <div className="work-links">
      {github && <a href={github} target="_blank" rel="noreferrer">Kod na GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>}
      {live && <a href={live} target="_blank" rel="noreferrer">Otwórz projekt <ArrowUpRight aria-hidden="true" size={14} /></a>}
    </div>
  )
)

const FeaturedWork = ({ project }: { project: FeaturedProject }) => {
  const { category, caption, dimensions, steps, views } = project.showcase
  const [selectedView, setSelectedView] = useState(0)
  const view = views[selectedView]
  const titleId = `${project.id}-title`
  const mediaId = `${project.id}-media`

  return (
    <article id={project.id} className="featured-work" aria-labelledby={titleId}>
      <header className="featured-work__heading">
        <div>
          <p className="featured-work__category">{category}</p>
          <h3 id={titleId}>{project.title}</h3>
        </div>
        <p className="featured-work__description">{project.description}</p>
      </header>

      <figure className="featured-work__figure" data-featured-media={project.id === "golddigger" ? "" : undefined}>
        <div className="featured-work__bar">
          <span>{caption}</span>
          <div className="featured-work__views" role="group" aria-label={`Kadry projektu ${project.title}`}>
            {views.map(({ label }, index) => (
              <button
                type="button"
                key={label}
                aria-controls={mediaId}
                aria-pressed={selectedView === index}
                onClick={() => setSelectedView(index)}
              >
                {label}
              </button>
            ))}
          </div>
          <a href={project.image} target="_blank" rel="noreferrer" aria-label={`Otwórz pełny zrzut ekranu ${project.title} w nowej karcie`}>
            <Maximize2 size={15} aria-hidden="true" />
          </a>
        </div>
        <div id={mediaId} className="featured-work__screen">
          <img
            src={project.image}
            alt={`Zrzut ekranu aplikacji ${project.title}`}
            width={dimensions[0]}
            height={dimensions[1]}
            decoding="async"
            loading={project.id === "golddigger" ? "eager" : "lazy"}
            style={{ transformOrigin: view.origin ?? "50% 50%", transform: `scale(${view.scale ?? 1})` }}
          />
        </div>
        <figcaption className="featured-work__caption">
          <p aria-live="polite">{view.description}</p>
        </figcaption>
      </figure>

      <div className="featured-work__details">
        <ol className="work-steps" aria-label="Jak działa projekt" role="list">
          {steps.map((step, index) => (
            <li key={step}>
              {index > 0 && <ArrowRight size={14} aria-hidden="true" />}
              {step}
            </li>
          ))}
        </ol>
        <TechList tech={project.tech} />
        <ProjectLinks github={project.github} live={project.live} />
      </div>
    </article>
  )
}

const GmailExample = () => (
  <figure className="work-mail">
    <figcaption>Przykład przepływu</figcaption>
    <div className="work-mail__flow">
      <div>
        <p>Wiadomość</p>
        <strong>Demo produktu</strong>
        <span>Spotkanie w czwartek o 10:00.</span>
      </div>
      <ArrowRight className="work-mail__arrow-desktop" size={18} aria-hidden="true" />
      <ArrowDown className="work-mail__arrow-mobile" size={18} aria-hidden="true" />
      <div>
        <p>Notatka w Obsidianie</p>
        <code>## Demo produktu</code>
        <code>Czwartek, 10:00 · [[Spotkania]]</code>
      </div>
    </div>
  </figure>
)

const Projects = () => {
  const { projects } = siteData
  const featured = projects.filter((project): project is FeaturedProject => Boolean(project.showcase))
  const otherProjects = projects.filter((project) => !project.showcase)

  return (
    <SectionWrapper
      id="projects"
      className="portfolio-work"
      contentClassName="portfolio-work__content"
      aria-labelledby="projects-title"
    >
      <header className="portfolio-work__intro" data-projects-intro>
        <h2 id="projects-title">Wybrane projekty</h2>
        <a href="#pozostale-projekty">
          Pozostałe realizacje <ArrowDown size={16} aria-hidden="true" />
        </a>
      </header>

      <div className="portfolio-work__featured">
        {featured.map((project) => <FeaturedWork project={project} key={project.id} />)}
      </div>

      <section id="pozostale-projekty" className="more-work" aria-labelledby="more-work-title">
        <h3 id="more-work-title">Pozostałe realizacje</h3>
        {otherProjects.map((project) => (
          <article id={project.id} className="more-work__item" key={project.id}>
            <h4>{project.title}</h4>
            <div className="more-work__details">
              <p>{project.description}</p>
              <TechList tech={project.tech} />
              <ProjectLinks github={project.github} live={project.live} />
              {project.id === "gmail-obsidian" && <GmailExample />}
            </div>
          </article>
        ))}
      </section>
    </SectionWrapper>
  )
}

export { Projects }
