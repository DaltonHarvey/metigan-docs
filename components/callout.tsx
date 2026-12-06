import * as React from "react"
import { cn } from "@/lib/utils"

// A side note with the Metigan identity: a soft panel like the landing's code
// window, lit from its top edge in the note's colour (the landing's "seam"),
// and labelled with the landing's eyebrow, the arc drawn in that colour.
// Note is purple, Tip green, Careful amber, Error red. No icon, no grey box.
// Styles: .doc-note in app/globals.css.
type Variant = "default" | "note" | "info" | "warning" | "error" | "success" | "tip"

const tones: Record<Variant, { tone: "note" | "tip" | "careful" | "error"; label: string }> = {
  default: { tone: "note", label: "Note" },
  note: { tone: "note", label: "Note" },
  info: { tone: "note", label: "Note" },
  tip: { tone: "tip", label: "Tip" },
  success: { tone: "tip", label: "Good to know" },
  warning: { tone: "careful", label: "Careful" },
  error: { tone: "error", label: "Error" },
}

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant | null
  title?: string
}

export function Callout({ className, variant = "default", title, children, ...props }: CalloutProps) {
  const { tone, label } = tones[variant || "default"]

  return (
    <aside data-tone={tone} className={cn("doc-note not-prose", className)} {...props}>
      <span className="doc-note-label">{label}</span>
      {title && <p className="doc-note-title">{title}</p>}
      <div className="doc-note-body">{children}</div>
    </aside>
  )
}
