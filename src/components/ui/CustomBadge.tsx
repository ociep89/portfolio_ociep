import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-full px-3 py-0.5",
    "text-xs font-medium uppercase tracking-wider",
    "transition-colors duration-200",
    "border",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-cozy-bg-tertiary text-cozy-cream",
          "border-transparent",
        ],
        outline: [
          "bg-transparent text-cozy-stone",
          "border-cozy-border",
        ],
        gold: [
          "bg-cozy-gold/10 text-cozy-gold",
          "border-cozy-gold/20",
        ],
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface CustomBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const CustomBadge = React.forwardRef<HTMLSpanElement, CustomBadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, className }))}
        {...props}
      />
    )
  }
)

CustomBadge.displayName = "CustomBadge"

export { CustomBadge, badgeVariants }
