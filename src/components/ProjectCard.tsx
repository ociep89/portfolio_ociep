import { LucideIcon } from "lucide-react"
import { CustomCard } from "./ui/CustomCard"
import { CustomBadge } from "./ui/CustomBadge"

export interface ProjectCardProps {
  title: string
  description: string
  stats: { value: string; label: string }[]
  tech: string[]
  github?: string
  live?: string
  icon: LucideIcon
  image?: string
}

const ProjectCard = ({ title, description, stats, tech, github, live, icon: Icon, image }: ProjectCardProps) => {
  return (
    <CustomCard className="group overflow-hidden">
      {/* Image area */}
      <div className="relative aspect-video overflow-hidden bg-cozy-bg-tertiary flex items-center justify-center">
        {image ? (
          <>
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cozy-bg-secondary to-transparent opacity-40 pointer-events-none" />
          </>
        ) : (
          <>
            <Icon className="w-12 h-12 text-cozy-muted transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-cozy-bg-secondary to-transparent opacity-40 pointer-events-none" />
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-cozy-cream text-xl font-semibold mb-2">{title}</h3>
        <p className="text-cozy-stone text-sm mb-4">{description}</p>
        
        {/* Stats */}
        <div className="flex gap-6 mb-4">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-cozy-gold font-semibold text-lg">{stat.value}</div>
              <div className="text-cozy-muted text-xs uppercase">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t, i) => (
            <CustomBadge key={i} variant="gold">{t}</CustomBadge>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="text-cozy-gold hover:underline text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cozy-gold rounded px-1 -ml-1">
              GitHub →
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="text-cozy-gold hover:underline text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cozy-gold rounded px-1">
              Live →
            </a>
          )}
        </div>
      </div>
    </CustomCard>
  )
}

export { ProjectCard }
