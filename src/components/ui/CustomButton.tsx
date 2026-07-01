import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-body font-medium text-sm rounded-lg",
    "transition-all duration-300 ease-out",
    "hover:scale-[1.02] active:scale-[0.98]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cozy-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cozy-bg",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer select-none",
  ],
  {
    variants: {
      variant: {
        gold: [
          "bg-cozy-gold text-cozy-bg",
          "hover:bg-cozy-amber",
          "shadow-[0_0_20px_rgba(212,165,116,0.2)]",
          "hover:shadow-[0_0_30px_rgba(212,165,116,0.35)]",
        ],
        outline: [
          "border border-cozy-gold text-cozy-gold bg-transparent",
          "hover:bg-cozy-gold/10",
        ],
        ghost: [
          "text-cozy-cream bg-transparent",
          "hover:bg-white/5",
        ],
      },
      size: {
        sm: "h-8 px-4 text-xs",
        default: "h-10 px-6 text-sm",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
)

export interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)

CustomButton.displayName = "CustomButton"

export { CustomButton, buttonVariants }
