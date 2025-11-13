import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "accent"
  size?: "default" | "sm" | "lg" | "xl"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"

    const variantStyles = {
      default: "bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md",
      secondary: "bg-secondary text-white hover:bg-secondary-light shadow-sm hover:shadow-md",
      accent: "bg-accent text-white hover:bg-primary shadow-sm hover:shadow-md",
      destructive: "bg-error text-white hover:bg-red-700 shadow-sm hover:shadow-md",
      outline: "border-2 border-primary text-primary hover:bg-bg-secondary transition-colors",
      ghost: "text-primary hover:bg-bg-secondary transition-colors",
    }

    const sizeStyles = {
      sm: "h-8 px-3 text-sm",
      default: "h-10 px-6 py-2 text-base",
      lg: "h-11 px-8 text-base",
      xl: "h-12 px-8 text-lg",
    }

    return (
      <button
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

export { Button }
