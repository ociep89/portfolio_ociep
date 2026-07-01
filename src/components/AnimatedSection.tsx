import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

const AnimatedSection = ({ children, className, delay = 0 }: AnimatedSectionProps) => {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      className={cn(
        "animate-on-scroll",
        isInView && "is-visible",
        delay > 0 && `delay-${delay * 100}`,
        className
      )}
    >
      {children}
    </div>
  )
}

export { AnimatedSection }
