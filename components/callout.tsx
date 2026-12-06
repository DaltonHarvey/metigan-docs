import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertCircle, CheckCircle2, Info, AlertTriangle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

const calloutVariants = cva(
  "not-prose relative my-6 rounded-r-[12px] border-0 border-l-2 py-4 pl-5 pr-5 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-5 [&>svg]:top-[18px]",
  {
    variants: {
      variant: {
        default: "border-[var(--gl)] bg-[rgba(255,255,255,0.025)] text-[#b9b5c6] [&>svg]:text-[#8d899c]",
        note: "border-[#8b5cf6] bg-[rgba(159,103,255,0.07)] text-[#c9c5d6] [&>svg]:text-[#b9a4ff]",
        info: "border-[#8b5cf6] bg-[rgba(159,103,255,0.07)] text-[#c9c5d6] [&>svg]:text-[#b9a4ff]",
        warning: "border-[#fcd34d] bg-[rgba(252,211,77,0.06)] text-[#c9c5d6] [&>svg]:text-[#fcd34d]",
        error: "border-[#f87171] bg-[rgba(248,113,113,0.07)] text-[#c9c5d6] [&>svg]:text-[#fca5a5]",
        success: "border-[#34d399] bg-[rgba(52,211,153,0.07)] text-[#c9c5d6] [&>svg]:text-[#7ee6be]",
        tip: "border-[#8b5cf6] bg-[rgba(159,103,255,0.07)] text-[#c9c5d6] [&>svg]:text-[#b9a4ff]",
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
        <div className="mb-1 text-[14.5px] font-medium leading-snug tracking-[-0.01em] text-white">
          {title}
        </div>
      )}
      <div className="text-[14px] font-light leading-[1.7] [&_p]:mt-2 [&_code]:rounded-md [&_code]:bg-[rgba(255,255,255,0.06)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[13px]">
        {children}
      </div>
    </div>
  )
}

