import * as React from "react"
import { cn } from "@/lib/utils"

export interface CustomCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  onClick?: React.MouseEventHandler<HTMLDivElement>
}

const CustomCard = React.forwardRef<HTMLDivElement, CustomCardProps>(
  ({ className, children, onClick, ...props }, ref) => {
    return (
      <div
        ref={ref}
        onClick={onClick}
        className={cn(
          "relative rounded-xl overflow-hidden",
          "bg-cozy-bg-secondary",
          "border border-cozy-border",
          "transition-all duration-500 ease-out",
          "hover:border-cozy-gold/50",
          "hover:shadow-[0_0_30px_rgba(212,165,116,0.15)]",
          onClick && "cursor-pointer",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

CustomCard.displayName = "CustomCard"

const CustomCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-8", className)}
    {...props}
  />
))
CustomCardHeader.displayName = "CustomCardHeader"

const CustomCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("px-8 pb-8 pt-0", className)}
    {...props}
  />
))
CustomCardContent.displayName = "CustomCardContent"

const CustomCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center px-8 pb-8 pt-0", className)}
    {...props}
  />
))
CustomCardFooter.displayName = "CustomCardFooter"

export { CustomCard, CustomCardHeader, CustomCardContent, CustomCardFooter }
