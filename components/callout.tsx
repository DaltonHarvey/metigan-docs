import * as React from "react"
import { cn } from "@/lib/utils"

// A side note in the landing's language: no tinted box, no icon. Thin lines
// above and below, a small mono label in the variant's colour on the left,
// the note on the right. A title, when there is one, opens the note.
type Variant = "default" | "note" | "info" | "warning" | "error" | "success" | "tip"

const labels: Record<Variant, { text: string; color: string }> = {
  default: { text: "Note", color: "text-[var(--k-8d899c)]" },
  note: { text: "Note", color: "text-[var(--k-b9a4ff)]" },
  info: { text: "Note", color: "text-[var(--k-b9a4ff)]" },
  tip: { text: "Tip", color: "text-[var(--k-b9a4ff)]" },
  success: { text: "Done", color: "text-[var(--k-7ee6be)]" },
  warning: { text: "Careful", color: "text-[var(--k-warn)]" },
  error: { text: "Error", color: "text-[var(--k-fca5a5)]" },
}

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant | null
  title?: string
}

export function Callout({ className, variant = "default", title, children, ...props }: CalloutProps) {
  const label = labels[variant || "default"]

  return (
    <aside
      className={cn(
        "not-prose my-6 grid gap-x-6 gap-y-1.5 border-y border-[var(--gl)] py-5 sm:grid-cols-[72px_1fr]",
        className
      )}
      {...props}
    >
      <span className={cn("pt-[3px] font-mono text-[12px] leading-[1.6]", label.color)}>{label.text}</span>
      <div className="min-w-0 text-[15px] font-light leading-[1.7] text-[var(--k-a6a1b5)] [&_a]:font-medium [&_a]:text-[var(--k-d2c0ff)] hover:[&_a]:underline [&_code]:rounded-md [&_code]:bg-[var(--k-a255255255006)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_li]:mt-1 [&_p+p]:mt-2 [&_strong]:font-medium [&_strong]:text-[var(--k-ffffff)] [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {title && <p className="mb-1 font-medium text-[var(--k-ffffff)]">{title}</p>}
        {children}
      </div>
    </aside>
  )
}
