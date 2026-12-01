import { SectionWrapper } from "@/components/SectionWrapper"
import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

const STATS = [
  { value: "USTEC", label: "rynek analizowany przez GoldDigger", valueColor: "text-cozy-gold" },
  { value: "MT5", label: "integracja tradingowa", valueColor: "text-cozy-cream" },
  { value: "Linux VPS", label: "środowisko serwerowe", valueColor: "text-cozy-amber" },
  { value: "PortSwigger · THM", label: "nauka cyberbezpieczeństwa", valueColor: "text-cozy-cream" },
]

const Stats = () => {
  const { ref, isInView } = useInView()

  return (
    <SectionWrapper id="stats" className="border-y border-cozy-border" contentClassName="py-16 lg:py-16">
      <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((stat, idx) => (
          <div 
            key={idx} 
            className={cn(
              "flex flex-col items-center",
              isInView && "stat-animated",
              isInView && `stat-delay-${idx + 1}`
            )}
            style={{ opacity: isInView ? undefined : 0 }}
          >
            <span className={`text-3xl font-display ${stat.valueColor}`}>{stat.value}</span>
            <span className="text-cozy-muted text-sm uppercase tracking-wider mt-2">{stat.label}</span>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export { Stats }
