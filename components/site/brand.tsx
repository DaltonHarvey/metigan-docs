// The Metigan mark (two arches), as on metigan.io and the app's login.
// Takes currentColor so it follows the text colour.
import { cn } from "@/lib/utils"

const ARCHES =
  "M84 270V190A70 70 0 0 1 224 190V270H176V190A22 22 0 0 0 132 190V270ZM176 270V150A70 70 0 0 1 316 150V270H268V150A22 22 0 0 0 224 150V270Z"

export function MetiganSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="84 80 232 190" className={cn("h-5 w-auto flex-none", className)} fill="currentColor" aria-hidden focusable="false">
      <path d={ARCHES} />
    </svg>
  )
}
