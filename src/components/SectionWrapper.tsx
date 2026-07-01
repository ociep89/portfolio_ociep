import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  children: React.ReactNode
  className?: string
  minHeight?: string
  contentClassName?: string
}

const SectionWrapper = React.forwardRef<HTMLElement, SectionWrapperProps>(
  (
    {
      id,
      children,
      className,
      minHeight,
      contentClassName,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn("w-full", className)}
        style={{
          minHeight,
          ...style,
        }}
        {...props}
      >
        <div
          className={cn(
            "max-w-7xl mx-auto",
            "px-6 py-24 lg:py-32",
            contentClassName
          )}
        >
          {children}
        </div>
      </section>
    )
  }
)

SectionWrapper.displayName = "SectionWrapper"

export { SectionWrapper }
