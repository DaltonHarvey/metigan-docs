import { cn } from "@/lib/utils"

// The step number in a small round tile (01, 02, ...), like the round icon
// tiles on the docs home: soft purple fill, the site's sans, tabular digits.
// Numbered lists in running text get the same tile from .prose ol in
// app/globals.css.
export function StepNumber({ n, className }: { n: number; className?: string }) {
  return (
    <span
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[11px] font-medium not-italic leading-none tabular-nums tracking-normal text-[var(--k-d2c0ff)]",
        className
      )}
    >
      {String(n).padStart(2, "0")}
    </span>
  )
}
