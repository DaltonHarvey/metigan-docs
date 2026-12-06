import { StepNumber } from "@/components/site/step-number"
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

// The docs' shared blocks in the landing's language. Everything is not-prose:
// the sizes here are the ones the pages agree on, whatever the prose rules say.

export type StepItem = {
  title: string
  text?: ReactNode
  href?: string
  link?: string
}

// Numbered rows (01, 02, ...): the round step tile beside the title's line,
// title, text and an optional link, thin lines between rows.
export function Steps({ items, className }: { items: StepItem[]; className?: string }) {
  return (
    <ol className={cn("not-prose my-6 grid list-none gap-px border-y border-[var(--gl)] bg-[var(--gl)] p-0", className)}>
      {items.map((item, i) => (
        <li key={item.title} className="m-0 flex items-start gap-4 bg-background py-6">
          <span className="flex h-[22.4px] shrink-0 items-center">
            <StepNumber n={i + 1} />
          </span>
          <span className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[16px] font-medium leading-[1.4] tracking-[-0.015em] text-[var(--k-ffffff)]">{item.title}</span>
            {item.text && <span className="text-[14px] font-light leading-[1.65] text-[var(--k-958fa6)]">{item.text}</span>}
            {item.href && item.link && (
              <Link href={item.href} className="mt-1 inline-flex w-fit items-center gap-1.5 text-[14px] font-medium text-[var(--k-d2c0ff)] hover:underline">
                {item.link} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </span>
        </li>
      ))}
    </ol>
  )
}

export type CellItem = {
  title: string
  text?: ReactNode
  icon?: LucideIcon
  href?: string
  tone?: "error" | "warning" | "success"
  children?: ReactNode
}

const toneText = {
  error: "text-[var(--k-fca5a5)]",
  warning: "text-[var(--k-warn)]",
  success: "text-[var(--k-7ee6be)]",
}

// Equal cells closed by thin lines, as the landing's feature rows (.kc-item).
// A cell with href is a link with an "Open" line at the bottom.
export function Cells({ items, cols = 2, className }: { items: CellItem[]; cols?: 2 | 3; className?: string }) {
  return (
    <div
      className={cn(
        "not-prose my-6 grid gap-px border-y border-[var(--gl)] bg-[var(--gl)]",
        cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2",
        className
      )}
    >
      {items.map((item, i) => {
        const Icon = item.icon
        // the last cell stretches over what is left of its row, so no empty
        // grey cell shows at the end of the grid
        const last = i === items.length - 1
        const span = !last
          ? ""
          : cols === 3
            ? cn(items.length % 2 === 1 && "sm:col-span-2", items.length % 3 === 1 ? "lg:col-span-3" : items.length % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1")
            : items.length % 2 === 1 ? "md:col-span-2" : ""
        const body = (
          <>
            {Icon && (
              <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--k-a159103255014)] text-[var(--k-d2c0ff)]">
                <Icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
            )}
            <span className={cn("text-[17px] font-medium leading-[1.3] tracking-[-0.02em]", item.tone ? toneText[item.tone] : "text-[var(--k-ffffff)]")}>
              {item.title}
            </span>
            {item.text && <span className="mt-2 text-[14.5px] font-light leading-[1.65] text-[var(--k-958fa6)]">{item.text}</span>}
            {item.children && <div className="mt-3 text-[14px] font-light leading-[1.65] text-[var(--k-958fa6)]">{item.children}</div>}
            {item.href && (
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] text-[var(--k-d2c0ff)]">
                Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            )}
          </>
        )
        return item.href ? (
          <Link key={item.title} href={item.href} className={cn("group flex flex-col bg-background px-6 py-7 transition-colors hover:bg-[var(--k-a255255255004)]", span)}>
            {body}
          </Link>
        ) : (
          <div key={item.title} className={cn("flex flex-col bg-background px-6 py-7", span)}>
            {body}
          </div>
        )
      })}
    </div>
  )
}
