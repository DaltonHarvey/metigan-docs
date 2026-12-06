import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertCircle, CheckCircle2, Info, AlertTriangle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

const calloutVariants = cva(
  "not-prose relative my-6 rounded-r-[12px] border-0 border-l-2 py-4 pl-5 pr-5 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-5 [&>svg]:top-[18px]",
  {
    variants: {
      variant: {
        default: "border-[var(--gl)] bg-[var(--k-a2552552550025)] text-[var(--k-b9b5c6)] [&>svg]:text-[var(--k-8d899c)]",
        note: "border-[var(--k-8b5cf6)] bg-[var(--k-a159103255007)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-b9a4ff)]",
        info: "border-[var(--k-8b5cf6)] bg-[var(--k-a159103255007)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-b9a4ff)]",
        warning: "border-[var(--k-fcd34d)] bg-[var(--k-a25221177006)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-fcd34d)]",
        error: "border-[var(--k-f87171)] bg-[var(--k-a248113113007)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-fca5a5)]",
        success: "border-[var(--k-34d399)] bg-[var(--k-a52211153007)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-7ee6be)]",
        tip: "border-[var(--k-8b5cf6)] bg-[var(--k-a159103255007)] text-[var(--k-c9c5d6)] [&>svg]:text-[var(--k-b9a4ff)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const iconMap = {
  default: Info,
  note: Info,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
  success: CheckCircle2,
  tip: Lightbulb,
}

export interface CalloutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof calloutVariants> {
  title?: string
}

export function Callout({ className, variant = "default", title, children, ...props }: CalloutProps) {
  const Icon = iconMap[variant || "default"]

  return (
    <div className={cn(calloutVariants({ variant }), className)} {...props}>
      <Icon className="h-4 w-4" />
      {title && (
        <div className="mb-1 text-[14.5px] font-medium leading-snug tracking-[-0.01em] text-[var(--k-ffffff)]">
          {title}
        </div>
      )}
      <div className="text-[14px] font-light leading-[1.7] [&_p]:mt-2 [&_code]:rounded-md [&_code]:bg-[var(--k-a255255255006)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px]">
        {children}
      </div>
    </div>
  )
}

